import { Router } from 'express';
import UserController from '../controllers/user.controller.js';

class UserRouter {
    constructor() {
        this.router = Router();
        this.routes();
    }
    routes() {
        this.router.get('/rut/:rut', UserController.getUserByRut);
        this.router.get('/email/:email', UserController.getUserByEmail);
        this.router.post('/', UserController.createUser);

    }
}

export default new UserRouter().router;
