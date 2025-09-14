import userRepository from "../../../persistence/repository/user/user.repository.js";
import CognitoService from "../../../service/cognito.service.js";
import { UserValidationException, UserAlreadyExistsException, UserCognitoException } from "../../../exceptions/UserException.js";
import { hashPassword } from "../../../utils/password.helper.js";

class UserService {
    async create(userData) {
        const { email, username, firstName, lastName, password } = userData;

        // Validación de campos requeridos
        if (!email || !username || !firstName || !lastName || !password) {
            throw new UserValidationException('Todos los campos son requeridos');
        }

        // Validación de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            throw new UserValidationException('El formato del email es inválido', 'email');
        }

        // Validación de contraseña
        if (password.length < 8) {
            throw new UserValidationException('La contraseña debe tener al menos 8 caracteres', 'password');
        }
        // Verificar si el usuario ya existe
        const existingUser = await userRepository.findByEmail(email);
        if (existingUser) {
            throw new UserAlreadyExistsException('Ya existe un usuario con este email');
        }

        try {
            // Registro en Cognito
            let cognitoResult;
            try {
                cognitoResult = await CognitoService.registreCongitoUser(email, password);
            } catch (cognitoError) {
                if (cognitoError.message && cognitoError.message.includes('User already exists')) {
                    throw new UserAlreadyExistsException('Ya existe un usuario con este email');
                }
                throw new UserCognitoException(cognitoError.message);
            }

            const cognitoId = cognitoResult.userSub;
            console.log('Cognito ID:', cognitoResult);
            // Encriptar la contraseña antes de guardar usando el helper
            const hashedPassword = await hashPassword(password);
            const userToSave = { ...userData, password: hashedPassword};

            const user = await userRepository.create(userToSave, cognitoId);
            if (user) {
                user.password = undefined;
            }
            return user;
        } catch (error) {
            // Si el error ya es una excepción personalizada, la re-lanzamos
            if (
                error.name === 'UserValidationException' ||
                error.name === 'UserAlreadyExistsException' ||
                error.name === 'UserCognitoException'
            ) {
                throw error;
            }
            // Para otros errores, los envolvemos en una excepción genérica
            throw new UserValidationException('Error al crear el usuario: ' + error.message);
        }
    }

    async getUserById(userId) {
        if (!userId) {
            throw new UserValidationException('El ID de usuario es requerido');
        }
        const user = await userRepository.getById(userId);
        if (!user) {
            throw new UserValidationException('Usuario no encontrado');
        }

        user.password = undefined;
        user.emailVerified = undefined;
        user.isActive = undefined; // No devolver el estado de actividad
        return user;
    }

    async getUserByExternalId(externalId) {
        if (!externalId) {
            throw new UserValidationException('El ID externo es requerido');
        }
        const user = await userRepository.findByExternalId(externalId);
        if (!user) {
            throw new UserValidationException('Usuario no encontrado');
        }
        user.password = undefined;
        user.emailVerified = undefined;
        user.isActive = undefined; // No devolver el estado de actividad
        return user;
    }

    // por cognito
    async isUserActive(email) {
        return CognitoService.isCognitoUserActiveAdmin(email)
            .then(result => {
                if (result.active) {
                    return { active: true, status: result.status };
                } else {
                    return { active: false, status: 'UNCONFIRMED' };
                }
            })
            .catch(err => {
                if (err.code === 'UserNotFoundException') {
                    return { active: false, status: 'NOT_FOUND' };
                }
                throw err;
            });
    }

    //validar si el usuario esta activo por externalId|
    async isUserActiveByExternalId(externalId) {
        if (!externalId) {
            throw new UserValidationException('El ID externo es requerido');
        }
        return userRepository.isUserActiveByExternalId(externalId)
            .then(isActive => {
                return { active: isActive };
            })
            .catch(err => {
                if (err.name === 'UserException') {
                    throw new UserValidationException(err.message);
                }
                throw err;
            });
    }


    async confirmAccount(email, code) {
        if (!email || !code) {
            throw new UserValidationException('Faltan datos requeridos');
        }
        try {
            await CognitoService.confirmUser(email, code);
            await userRepository.emailValidator(email);
            return true;
        } catch (error) {
            throw new UserCognitoException(error.message || 'No se pudo confirmar la cuenta');
        }
    }

    async updateUserProfile(externalId, userData) {
        if (!externalId || !userData) {
            throw new UserValidationException('Faltan datos requeridos');
        }
        try {
            const user = await userRepository.findByExternalId(externalId);ß
            if (!user) {
                throw new UserValidationException('Usuario no encontrado');
            }
            // Actualizar los datos del usuario
            await userRepository.update(user.id, userData);
            return "Usuario actualizado correctamente";
        } catch (error) {
            throw new UserValidationException('Error al actualizar el perfil: ' + error.message);
        }
    }

}

export default new UserService();

