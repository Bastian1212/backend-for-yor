import express from 'express';
import cors from 'cors';

import userModule from './modules/user/user.module.js';
import AnalyzeModule from './modules/phishing-detector/Analyze.module.js';
import dailyTipModule from './modules/dailyTip/dailyTip.module.js';
import UserModule from './modules/user/user.module.js';
import errorMiddleware from './exceptions/error.middleware.js';
import authModule from './modules/auth/auth.module.js';
export const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routers
// app.use(userModule);
app.use(AnalyzeModule);
app.use(dailyTipModule);
app.use(UserModule);
app.use(authModule);



// // Middleware para rutas no encontradas (404)
// app.use('*', (req, res, next) => {
//     const error = new Error(`Route ${req.originalUrl} not found`);
//     error.statusCode = 404;
//     error.name = 'NotFoundError';
//     next(error);
// });

// // Middleware de manejo de errores (debe ir al final)
// app.use(errorMiddleware);

export default app;
