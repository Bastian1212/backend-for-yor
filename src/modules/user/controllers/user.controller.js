// import UserRepository from '../../../persistence/repository/user/user.repository.js';
import errorMiddleware from '../../../exceptions/error.middleware.js';
import { UserException } from '../../../exceptions/UserException.js';
import UserService from '../services/user.service.js';
import {getSubFromToken, getUserIdFromRequest} from '../../../utils/jwt.util.js';
class UserController {

    getUserByRut(req, res, next) {
        const { rut } = req.params;
        UserRepository.findUserByRut(rut).then((user) => {
            if (!user) {
                throw new UserException('User not found', 404);
            }
            res.status(200).json({
                status: 'success',
                data: user,
            });
        }).catch(error => {
            res.status(error.statusCode || 500).json({
                status: false,
                message: error.message,
                exception: error.exception || error.name || 'Error'
            });
        });

    }

    getUserById(req, res, next) {
        const { id } = req.params;
        UserService.getUserById(id).then((user) => {
            if (!user) {
                throw new UserException('User not found', 404);
            }
            res.status(200).json({
                status: 'success',
                data: user,
            });
        }).catch(error => {
            res.status(error.statusCode || 500).json({
                status: false,
                message: "internal server error",
            });
        });

    }

    getUserProfile(req, res, next) {
        const userId = getUserIdFromRequest(req);
        UserService.getUserByExternalId(userId).then((user) => {
            res.status(200).json({
                status: 'success',
                data: user,
            });
        }).catch(error => {
            res.status(error.statusCode || 500).json({
                status: false,
                message: error.message,
                exception: error.exception || error.name || 'Error'
            });
        });
    }
    getUserByEmail(req, res, next) {
        const { email } = req.params;
        UserRepository.findUserByEmail(email).then((user) => {
            if (!user) {
                throw new UserException('User not found', 404);
            }
            res.status(200).json({
                status: 'success',
                data: user,
            });
        }).catch(error => {
            res.status(error.statusCode || 500).json({
                status: false,
                message: error.message,
                exception: error.exception || error.name || 'Error'
            });
        });

    }

    createUser(req, res, next) {
        console.log('Creating user with data:', req.body);
        UserService.create(req.body).then((user) => {
            res.status(201).json({
                message: 'User created successfully',
                status: true,
                data: user,
            });
        }).catch(error => {
            res.status(error.statusCode || 500).json({
                status: false,
                message: error.message,
                statusCode: error.statusCode,
            });
        });
    }

    confirmAccount(req, res, next) {
        const { email, code } = req.body;
        UserService.confirmAccount(email, code).then(() => {
            res.status(200).json({
                status: 'success',
                message: 'cuenta confirmada correctamente',
            });
        }).catch(error => {
            res.status(error.statusCode || 500).json({
                status: false,
                message: error.message,
            });
        });
    }

    isUserActive(req, res, next) {
        const { email } = req.params;
        UserService.isUserActive(email).then((result) => {
            res.status(200).json({
                status: 'success',
                data: result,
            });
        }).catch(error => {
            res.status(error.statusCode || 500).json({
                status: false,
                message: error.message,
                exception: error.exception || error.name || 'Error'
            });
        });
    }

    async updateUserProfile(req, res, next) {
        const userId = getUserIdFromRequest(req);

        try {
            const mensaje = await UserService.updateUserProfile(userId, req.body);
            res.status(200).json({
                status: 'success',
                message: mensaje,
            });
        } catch (error) {
            res.status(error.statusCode || 500).json({
                status: false,
                message: error.message || 'internal server error',s
            });
        }
    }
}

export default new UserController();
