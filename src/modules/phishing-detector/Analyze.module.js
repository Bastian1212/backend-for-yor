import { Router } from "express";
import AnalyzeRouter from "./router/Analyze.router.js";

class AnalyzeModule {
    constructor() {
        this.router = Router();
        this.router.use("/api/v1/analyze", AnalyzeRouter);
    }
}
export default new AnalyzeModule().router;