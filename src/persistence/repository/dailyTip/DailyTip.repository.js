import  {DailyTips} from "../../models/Dailytips/DailyTips.model.js";
import { sequelize } from "../../database/database.js";

class DailyTipRepository {

    async getDailyTipById(id) {
        return await DailyTips.findByPk(id);
    }

    async getAllDailyTips() {
        return await DailyTips.findAll();
    }

    async createDailyTip(data) {
        return await this.DailyTips.create(data);
    }

    async updateDailyTip(id, data) {
        const dailyTip = await DailyTips.getDailyTipById(id);
        if (dailyTip) {
        return await dailyTip.update(data);
        }
        throw new Error('Daily Tip not found');
    }

    async deleteDailyTip(id) {
        const dailyTip = await DailyTips.getDailyTipById(id);
        if (dailyTip) {
        return await dailyTip.destroy();
        }
        throw new Error('Daily Tip not found');
    }
}

export default new DailyTipRepository();
