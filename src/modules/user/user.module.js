import { Router } from "express";
import UserRouter from "./routers/user.router.js";

class UserModule {
    constructor() {
        this.router = Router();
        this.router.use("/api/v1/users", UserRouter);
    }
}

export default new UserModule().router;