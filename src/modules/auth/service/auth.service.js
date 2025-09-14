import cognitoService from "../../../service/cognito.service.js";
import OAuthException from "../../../exceptions/OAuthException.js";
import UserService from '../../user/services/user.service.js';
import {getSubFromToken} from "../../../utils/jwt.util.js";
class AuthService {
    async confirmUser(email, code) {
        if (!email || !code) {
            throw new OAuthException('Email y código son requeridos', 400, 'OAUTH_MISSING_FIELDS');
        }
        try {
            await cognitoService.confirmUser(email, code);
            return true;
        } catch (error) {
            throw new OAuthException(error.message || 'No se pudo confirmar la cuenta', 400, 'OAUTH_CONFIRM_ERROR');
        }
    }
    async loginUser(email, password) {
        if (!email || !password) {
            throw new OAuthException('Email y contraseña son requeridos', 400, 'OAUTH_MISSING_FIELDS');
        }
        try {
            const token = await cognitoService.loginUser(email, password);
            console.log("token:", token.accessToken);

            //obtner la información del usuario
            const user = await UserService.getUserByExternalId(getSubFromToken(token.accessToken));
            // validar si el usuario esta activo
            const isActive = await UserService.isUserActiveByExternalId(user.externalId);
            if (!isActive.active) {
                throw new OAuthException('Usuario inactivo', 403, 'OAUTH_USER_INACTIVE');
            }

            if (!user) {
                throw new OAuthException('Usuario no encontrado', 404, 'OAUTH_USER_NOT_FOUND');
            }

            return {
                token: token.accessToken,
                user
            };

        } catch (error) {
            throw new OAuthException(error.message || 'Error al iniciar sesión', 401, 'OAUTH_LOGIN_ERROR');
        }
    }
    async resendConfirmationCode(email) {

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            throw new OAuthException('El formato del email es inválido', 400, 'OAUTH_INVALID_EMAIL');
        }
        if (!email) {
            throw new OAuthException('Email es requerido', 400, 'OAUTH_MISSING_EMAIL');
        }
        try {
            await cognitoService.resendConfirmationCode(email);
            return true;
        } catch (error) {
            throw new OAuthException(error.message || 'No se pudo reenviar el código', 400, 'OAUTH_RESEND_ERROR');
        }
    }
}

export default new AuthService();
