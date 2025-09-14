import { classifyImage } from '../../../utils/phishingClassifier.js';
import fs from 'fs/promises';
import { AnalyzerException } from '../../../exceptions/AnalyzerException.js';
import PhishingRequestsRepository from '../../../persistence/repository/phishingDetector/phishingRequests.repository.js';
import S3Service from '../../../service/s3.service.js';
import crypto from 'crypto';


class PhishingDetectorService {
  /**
   * Analiza una imagen para detectar intento de phishing, la sube a S3 y guarda la solicitud si no supera el límite diario
   * @param {string} imagePath - Ruta local de la imagen
   * @param {string} userId - sub del usuario
   * @param {string} originalFileName - Nombre original del archivo (opcional)
   * @returns {Promise<{resultado: object, usedCount: number, canAnalyze: boolean, s3Key: string}>} Resultado del análisis y datos de control
   */
  async analyze(imagePath, userId, originalFileName = null) {
    try {
      // Validar límite diario antes de analizar
      const { canAnalyze, count } = await this.canAnalyzeToday(userId);
      if (!canAnalyze) {
        throw new AnalyzerException('Se ha alcanzado el límite diario de análisis para este usuario.', 429, { count, canAnalyze });
      }

      // Analizar la imagen
      const resultado = await classifyImage(imagePath);

      // Subir imagen a S3 con la estructura /{userId}/anti-phishing/
      const s3Key = await S3Service.uploadImage(imagePath, userId, originalFileName);
      console.log(`📁 Imagen guardada en S3: ${s3Key}`);

      // Guardar la solicitud con la referencia de S3
      await this.saveRequest({
        userId,
        imagePath: s3Key, // Guardamos la key de S3 en lugar de la ruta local
        aiResponse: resultado
      });

      return {
        resultado,
        usedCount: count + 1,
        canAnalyze: (count + 1) < 5,
        s3Key
      };
    } catch (error) {
      console.error('❌ Error en PhishingService.analyze:', error);

      // Limpiar archivo local en caso de error (si aún existe)
      try {
        await fs.unlink(imagePath);
        console.log(`🗑️ Archivo local limpiado después del error: ${imagePath}`);
      } catch (unlinkError) {
        console.log(`ℹ️ Archivo local ya fue eliminado o no existe: ${imagePath}`);
      }

      // Si el error es AnalyzerException y tiene count/canAnalyze, propágalos
      if (error instanceof AnalyzerException && error.data) {
        throw error;
      }
      throw new AnalyzerException(error.message || 'No se pudo analizar la imagen.', error.statusCode || 500);
    }
  }

  /**
   * Valida si el usuario ha superado el límite de 5 análisis por día y devuelve el conteo
   * @param {string} userId - El sub del usuario
   * @returns {Promise<{canAnalyze: boolean, count: number}>}
   */
  async canAnalyzeToday(userId) {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);
    const count = await PhishingRequestsRepository.countByUserIdAndDate(userId, startOfDay, endOfDay);
    console.log(`Análisis realizados hoy: ${count} para el usuario ${userId}`);
    return { canAnalyze: count < 5, count };
  }

  /**
   * Guarda una solicitud de análisis de phishing en la base de datos usando el repositorio
   * @param {object} data - Datos para guardar
   * @param {string} data.userId - ID externo del usuario (sub)
   * @param {string} data.imagePath - S3 key de la imagen guardada
   * @param {object} data.aiResponse - Respuesta de la IA
   * @returns {Promise<PhishingRequest>} La solicitud guardada
   */
  async saveRequest({ userId, imagePath, aiResponse }) {
    try {
      const request = await PhishingRequestsRepository.createPhishingRequest({
        id: crypto.randomUUID(),
        userId,
        imagePath,
        aiResponse,
        requestedAt: new Date()
      });
      return request;
    } catch (error) {
      console.error('❌ Error al guardar PhishingRequest:', error);
      throw new AnalyzerException('No se pudo generar la solicitud.', 500);
    }
  }

  /**
   * Obtiene el historial de análisis de un usuario con URLs de acceso a las imágenes
   * @param {string} userId - ID del usuario
   * @param {number} limit - Límite de resultados (opcional)
   * @param {number} offset - Offset para paginación (opcional)
   * @returns {Promise<Array>} Historial de análisis con URLs de imágenes
   */
  async getUserAnalysisHistory(userId, limit = 10, offset = 0) {
    try {
      const requests = await PhishingRequestsRepository.findByUserId(userId, limit, offset);

      // Agregar URLs de acceso a las imágenes
      const requestsWithUrls = await Promise.all(
        requests.map(async (request) => {
          const signedUrl = await S3Service.getSignedUrl(request.imagePath, 3600); // 1 hora

          return {
            ...request.toJSON(), // Convertir el objeto Sequelize a JSON plano
            signedUrl: signedUrl     // URL firmada (para buckets privados)
          };
        })
      );

      return requestsWithUrls;
    } catch (error) {
      console.error('❌ Error al obtener historial de análisis:', error);
      throw new AnalyzerException('No se pudo obtener el historial de análisis.', 500);
    }
  }
}

export default new PhishingDetectorService();

