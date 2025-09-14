import {Router} from 'express';
import AuthRouter from './routers/auth.router.js';

class AuthModule {
    constructor() {
        this.router = Router();
        this.router.use('/api/v1/auth', AuthRouter);
    }
}

export default new AuthModule().router;
