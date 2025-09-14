import { S3Client, PutObjectCommand, DeleteObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

class S3Service {
  constructor() {
    this.s3Client = new S3Client({
      region: process.env.AWS_REGION || 'us-east-1',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      },
    });
    this.bucketName = process.env.S3_BUCKET_NAME;
  }

  /**
   * Sube una imagen al S3 en la estructura /{userId}/anti-phishing/{filename}
   * @param {string} localFilePath - Ruta local del archivo
   * @param {string} userId - ID del usuario
   * @param {string} originalFileName - Nombre original del archivo (opcional)
   * @returns {Promise<string>} URL/key del archivo en S3
   */
  async uploadImage(localFilePath, userId, originalFileName = null) {
    try {
      // Leer el archivo local
      const fileContent = await fs.readFile(localFilePath);

      // Generar nombre único para el archivo
      const fileExtension = path.extname(originalFileName || localFilePath);
      const uniqueFileName = `${crypto.randomUUID()}${fileExtension}`;

      // Crear la key con la estructura requerida
      const s3Key = `${userId}/anti-phishing/${uniqueFileName}`;

      // Determinar el content type basado en la extensión
      const contentType = this.getContentType(fileExtension);

      const uploadParams = {
        Bucket: this.bucketName,
        Key: s3Key,
        Body: fileContent,
        ContentType: contentType,
        ServerSideEncryption: 'AES256', // Encriptación del lado del servidor
      };

      const command = new PutObjectCommand(uploadParams);
      await this.s3Client.send(command);

      console.log(`✅ Imagen subida exitosamente a S3: ${s3Key}`);

      // Eliminar el archivo local después de subirlo
      await fs.unlink(localFilePath);
      console.log(`🗑️ Archivo local eliminado: ${localFilePath}`);

      return s3Key;
    } catch (error) {
      console.error('❌ Error al subir imagen a S3:', error);
      throw new Error(`Error al subir imagen a S3: ${error.message}`);
    }
  }

  /**
   * Elimina una imagen de S3
   * @param {string} s3Key - Key del archivo en S3
   * @returns {Promise<void>}
   */
  async deleteImage(s3Key) {
    try {
      const deleteParams = {
        Bucket: this.bucketName,
        Key: s3Key,
      };

      const command = new DeleteObjectCommand(deleteParams);
      await this.s3Client.send(command);

      console.log(`🗑️ Imagen eliminada de S3: ${s3Key}`);
    } catch (error) {
      console.error('❌ Error al eliminar imagen de S3:', error);
      throw new Error(`Error al eliminar imagen de S3: ${error.message}`);
    }
  }

  /**
   * Obtiene la URL pública del archivo (si el bucket es público)
   * @param {string} s3Key - Key del archivo en S3
   * @returns {string} URL pública del archivo
   */
  getPublicUrl(s3Key) {
    return `https://${this.bucketName}.s3.${process.env.AWS_REGION || 'us-east-1'}.amazonaws.com/${s3Key}`;
  }

  /**
   * Genera una URL firmada para acceso temporal al archivo (para buckets privados)
   * @param {string} s3Key - Key del archivo en S3
   * @param {number} expiresIn - Tiempo de expiración en segundos (por defecto 1 hora)
   * @returns {Promise<string>} URL firmada
   */
  async getSignedUrl(s3Key, expiresIn = 3600) {
    try {
      const command = new GetObjectCommand({
        Bucket: this.bucketName,
        Key: s3Key,
      });

      const signedUrl = await getSignedUrl(this.s3Client, command, { expiresIn });
      return signedUrl;
    } catch (error) {
      console.error('❌ Error al generar URL firmada:', error);
      throw new Error(`Error al generar URL firmada: ${error.message}`);
    }
  }

  /**
   * Determina el content type basado en la extensión del archivo
   * @param {string} fileExtension - Extensión del archivo
   * @returns {string} Content type
   */
  getContentType(fileExtension) {
    const contentTypes = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.gif': 'image/gif',
      '.webp': 'image/webp',
      '.svg': 'image/svg+xml',
      '.bmp': 'image/bmp',
      '.tiff': 'image/tiff',
    };

    return contentTypes[fileExtension.toLowerCase()] || 'application/octet-stream';
  }
}

export default new S3Service();
