import {Router} from 'express';
import DailyTipController from '../controller/dailyTip.controller.js';
class DailyTipRouter {
    constructor() {
        this.router = Router();
        this.routes();
    }

    routes() {
        this.router.get('/', DailyTipController.getAllDailyTips);
        this.router.get('/random', DailyTipController.getRandomDailyTip);
        this.router.get('/:id', DailyTipController.getDailyTipById);
        this.router.post('/', DailyTipController.createDailyTip);
        this.router.put('/:id', DailyTipController.updateDailyTip);
        this.router.delete('/:id', DailyTipController.deleteDailyTip);
    }
}

export default new DailyTipRouter().router;