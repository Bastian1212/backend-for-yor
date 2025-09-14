
import AuthService from '../service/auth.service.js';

class AuthController {

    async confirmAccount(req, res) {
        const { email, code } = req.body;
        AuthService.confirmUser(email, code)
            .then(() => {
                res.status(200).json({ status: true, message: 'Cuenta confirmada correctamente' });
            })
            .catch(error => {
                res.status(400).json({
                    status: false,
                    message: error.message || 'No se pudo confirmar la cuenta',
                });
            });
    }
    async login(req, res) {
        const { email, password } = req.body;

        AuthService.loginUser(email, password).then(data => {
            res.status(200).json({ status: true, data });
        }).catch(error => {
            res.status(401).json({
                status: false,
                message: error.message || 'Credenciales inválidas',
            });
        });
    }
    async resendConfirmation(req, res) {
        const { email } = req.body;
        AuthService.resendConfirmationCode(email)
            .then(() => {
                res.status(200).json({ status: true, message: 'Código reenviado correctamente' });
            })
            .catch(error => {
                res.status(400).json({
                    status: false,
                    message: error.message || 'No se pudo reenviar el código',
                });
            });
    }
}

export default new AuthController();
