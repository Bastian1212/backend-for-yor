class OAuthException extends Error {
    constructor(message = 'Error de autenticación OAuth', statusCode = 401, errorCode = 'OAUTH_ERROR', details = null) {
        super(message);
        this.name = 'OAuthException';
        this.statusCode = statusCode;
        this.errorCode = errorCode;
        this.exception = this.name;
        if (details) this.details = details;
    }
}

export default OAuthException;
