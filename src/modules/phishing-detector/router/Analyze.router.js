import { Router } from "express";
import multer from "multer";
import {authenticate} from "../../../middleware/auth.middleware.js";
import AnalyzeController from "../controller/Analyze.controller.js";

const upload = multer({ dest: "uploads/" });

class AnalyzeRouter {
    constructor() {
        this.router = Router();
        this.routes();
    }

    routes() {
        this.router.post("/", authenticate, upload.single("image"), AnalyzeController.analyzeImage);
        this.router.get("/history", authenticate, AnalyzeController.getAnalysisHistory);
    }
}

export default new AnalyzeRouter().router;