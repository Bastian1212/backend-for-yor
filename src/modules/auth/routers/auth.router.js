import { Router } from 'express';
import AuthController from '../controllers/auth.controller.js';

class AuthRouter {
    constructor() {
        this.router = Router();
        this.router.post('/login', AuthController.login);
        this.router.post('/resend-confirmation', AuthController.resendConfirmation);
        this.router.post('/confirm-account', AuthController.confirmAccount);
    }
}

export default new AuthRouter().router;
