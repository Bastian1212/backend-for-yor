import DailyTipRepository from '../../../persistence/repository/dailyTip/DailyTip.repository.js';
import {
    DailyTipNotFoundException,
    DailyTipValidationException,
    DailyTipCreationException,
    DailyTipUpdateException,
    DailyTipDeletionException
} from '../../../exceptions/DailyTipException.js';


class DailyTipController {
    async getAllDailyTips(req, res, next) {
        try {
            const tips = await DailyTipRepository.getAllDailyTips();
            res.status(200).json({
                status: 'success',
                success: true,
                statusCode: 200,
                message: 'Daily tips retrieved successfully',
                data: tips,
                timestamp: new Date().toISOString()
            });
        } catch (error) {
            next(error);
        }
    }


    async getRandomDailyTip(req, res, next) {
        try {
            const tip = await DailyTipRepository.getRandomDailyTip();
            if (!tip) {
                throw new DailyTipNotFoundException('No daily tips available');
            }
            res.status(200).json({
                status: 'success',
                success: true,
                statusCode: 200,
                message: 'Random daily tip retrieved successfully',
                data: tip,
                timestamp: new Date().toISOString()
            });
        } catch (error) {
            next(error);
        }
    }

    async getDailyTipById(req, res, next) {
        try {
            const { id } = req.params;
            if (!id) {
                throw new DailyTipValidationException('Daily tip ID is required');
            }

            const tip = await DailyTipRepository.getDailyTipById(id);
            if (!tip) {
                throw new DailyTipNotFoundException();
            }

            res.status(200).json({
                status: 'success',
                data: tip,
            });
        } catch (error) {
            res.status(error.statusCode || 500).json({
                status: 'error',
                success: false,
                message: error.message
            });essage
        }
    }

    async createDailyTip(req, res, next) {
        try {
            const { title, content, category, difficulty } = req.body;

            if (!title || !content || !category || !difficulty) {
                throw new DailyTipValidationException('Title, content, category, and difficulty are required');
            }

            const newTip = await DailyTipRepository.createDailyTip(req.body);
            if (!newTip) {
                throw new DailyTipCreationException('Failed to create daily tip');
            }

            res.status(201).json({
                status: 'success',
                message: 'Daily tip created successfully',
                data: newTip,
            });
        } catch (error) {
            res.status(error.statusCode || 500).json({
                status: 'error',
                success: false,
                message: error.message
            });essage
        }
    }

    async updateDailyTip(req, res, next) {
        try {
            const { id } = req.params;
            if (!id) {
                throw new DailyTipValidationException('Daily tip ID is required');
            }

            const existingTip = await DailyTipRepository.getDailyTipById(id);
            if (!existingTip) {
                throw new DailyTipNotFoundException(`Daily tip with ID ${id} not found`);
            }

            const updatedTip = await DailyTipRepository.updateDailyTip(id, req.body);
            if (!updatedTip) {
                throw new DailyTipUpdateException('Failed to update daily tip');
            }

            res.status(200).json({
                status: 'success',
                message: 'Daily tip updated successfully',
                data: updatedTip,
            });
        } catch (error) {
            res.status(error.statusCode || 500).json({
                status: 'error',
                success: false,
                message: error.message
            });
        }
    }

    async deleteDailyTip(req, res, next) {
        try {
            const { id } = req.params;
            if (!id) {
                throw new DailyTipValidationException('Daily tip ID is required');
            }

            const existingTip = await DailyTipRepository.getDailyTipById(id);
            if (!existingTip) {
                throw new DailyTipNotFoundException(`Daily tip with ID ${id} not found`);
            }

            const deleted = await DailyTipRepository.deleteDailyTip(id);
            if (!deleted) {
                throw new DailyTipDeletionException('Failed to delete daily tip');
            }

            res.status(200).json({
                status: 'success',
                message: 'Daily tip deleted successfully',
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new DailyTipController();
