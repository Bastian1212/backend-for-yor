import PhishingDetectorService from "../service/PhishingDetector.service.js";
import {getSubFromToken} from "../../../utils/jwt.util.js";

class AnalyzeController {

    analyzeImage(req, res) {
        const token = req.headers.authorization?.replace('Bearer ', '');
        console.log('Token:', token);
        const userId = getSubFromToken(token);
        console.log('User ID:', userId);

        const { file } = req;
        console.log('file', file);
        if (!file) {
            return res.status(400).json({ status: false, message: 'Image is required' });
        }

        // Pasar tanto la ruta del archivo como el nombre original
        PhishingDetectorService.analyze(file.path, userId, file.originalname)
            .then((result) => {
                res.status(200).json({
                    status: 'success',
                    data: result,
                });
            })
            .catch((error) => {
                res.status(error.statusCode).json({ status: false, message: error.message, data: error.data });
            });
    }

    /**
     * Obtiene el historial de análisis de un usuario
     */
    getAnalysisHistory(req, res) {
        const token = req.headers.authorization?.replace('Bearer ', '');
        const userId = getSubFromToken(token);

        const { limit = 10, offset = 0 } = req.query;

        PhishingDetectorService.getUserAnalysisHistory(userId, parseInt(limit), parseInt(offset))
            .then((history) => {
                res.status(200).json({
                    status: 'success',
                    data: history,
                });
            })
            .catch((error) => {
                res.status(error.statusCode || 500).json({
                    status: false,
                    message: error.message || 'Error al obtener el historial'
                });
            });
    }
}

export default new AnalyzeController();