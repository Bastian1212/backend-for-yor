export class UserException extends Error {
    constructor(message, statusCode = 400, errorCode = null, details = null) {
        super(message);
        this.name = 'UserException';
        this.statusCode = statusCode;
        this.errorCode = errorCode;
        this.exception = this.name;
        if (details) this.details = details;
    }
}

export class UserCognitoException extends UserException {
    constructor(message = 'Error en Cognito', details = null) {
        // Traducción de mensajes comunes de Cognito
        let userMessage = message;
        if (message.includes('Password did not conform with policy')) {
            userMessage = 'La contraseña no cumple con la política: Debe tener al menos una mayúscula, un número y 8 caracteres.';
        }
        super(userMessage, 400, 'USER_COGNITO_ERROR', details);
        this.name = 'UserCognitoException';
        this.exception = this.name;
        this.originalMessage = message;
    }
}

// Errores específicos de usuario
export class UserValidationException extends UserException {
    constructor(message = 'Datos de usuario inválidos', field = null, details = null) {
        super(message, 400, 'USER_VALIDATION_ERROR', details);
        this.field = field;
        this.name = 'UserValidationException';
        this.exception = this.name;
    }
}

export class UserNotFoundException extends UserException {
    constructor(message = 'Usuario no encontrado', details = null) {
        super(message, 404, 'USER_NOT_FOUND', details);
        this.name = 'UserNotFoundException';
        this.exception = this.name;
    }
}

export class UserAlreadyExistsException extends UserException {
    constructor(message = 'El usuario ya existe', details = null) {
        super(message, 409, 'USER_ALREADY_EXISTS', details);
        this.name = 'UserAlreadyExistsException';
        this.exception = this.name;
    }
}

export class UserAuthenticationException extends UserException {
    constructor(message = 'Error de autenticación', details = null) {
        super(message, 401, 'USER_AUTHENTICATION_ERROR', details);
        this.name = 'UserAuthenticationException';
        this.exception = this.name;
    }
}

export class UserAuthorizationException extends UserException {
    constructor(message = 'No tienes permisos para realizar esta acción', details = null) {
        super(message, 403, 'USER_AUTHORIZATION_ERROR', details);
        this.name = 'UserAuthorizationException';
        this.exception = this.name;
    }
}
