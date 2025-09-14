import { Router } from 'express';
import UserController from '../controllers/user.controller.js';
import {authenticate} from "../../../middleware/auth.middleware.js";
class UserRouter {
    constructor() {
        this.router = Router();
        this.routes();
    }
    routes() {
        this.router.get('/rut/:rut', UserController.getUserByRut);
        this.router.get('/id/:id', authenticate, UserController.getUserById);

        this.router.get('/profile', authenticate, UserController.getUserProfile);
        this.router.put('/profile/update', authenticate, UserController.updateUserProfile);
        this.router.get('/email/:email', UserController.getUserByEmail);
        this.router.post('/', UserController.createUser);
        this.router.post('/register', UserController.createUser);
        this.router.get('/verify/:email', UserController.isUserActive);
        this.router.post('/confirm-account', UserController.confirmAccount);



    }
}

export default new UserRouter().router;
