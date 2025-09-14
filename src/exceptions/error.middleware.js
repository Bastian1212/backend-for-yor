const errorMiddleware = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    // Log del error para debugging
    console.error(`[${new Date().toISOString()}] ${err.name || 'Error'}: ${message}`);
    if (err.stack && process.env.NODE_ENV === 'development') {
        console.error(err.stack);
    }

    // Respuesta JSON consistente con el formato de éxito
    const errorResponse = {
        status: 'error',
        success: false,
        statusCode,
        message,
        error: {
            type: err.name || 'Error',
            ...(process.env.NODE_ENV === 'development' && {
                stack: err.stack,
                details: err.toString()
            })
        },
        timestamp: new Date().toISOString()
    };

    res.status(statusCode).json(errorResponse);
}

export default errorMiddleware;