import {PhishingRequest} from "../../models/phishingDetector/phishingRequests.model.js";
import { Op } from 'sequelize';

class PhishingRequestsRepository {
    async createPhishingRequest(data) {
        return await PhishingRequest.create(data);
    }

    async countByUserId(userId) {
        return await PhishingRequest.count({ where: { userId } });
    }

    async countByUserIdAndDate(userId, startDate, endDate) {
        return await PhishingRequest.count({
            where: {
                userId,
                requestedAt: {
                    [Op.gte]: startDate,
                    [Op.lte]: endDate
                }
            }
        });
    }

    /**
     * Obtiene los registros de análisis de un usuario con paginación
     * @param {string} userId - ID del usuario
     * @param {number} limit - Límite de resultados
     * @param {number} offset - Offset para paginación
     * @returns {Promise<Array>} Array de registros de PhishingRequest
     */
    async findByUserId(userId, limit = 10, offset = 0) {
        return await PhishingRequest.findAll({
            where: { userId },
            limit,
            offset,
            order: [['requestedAt', 'DESC']] // Más recientes primero
        });
    }
}

export default new PhishingRequestsRepository();
