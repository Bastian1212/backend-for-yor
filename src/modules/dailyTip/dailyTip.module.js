import { Router } from "express";
import DailyTipRouter from "./router/dailyTip.router.js";

class DailyTipModule {
    constructor() {
        this.router = Router();
        this.router.use("/api/v1/daily-tips", DailyTipRouter);
    }
}

export default new DailyTipModule().router;