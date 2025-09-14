import { CognitoIdentityProviderClient, AdminGetUserCommand } from '@aws-sdk/client-cognito-identity-provider';
import dotenv from 'dotenv';
dotenv.config();
const cognitoClient = new CognitoIdentityProviderClient({ region: process.env.COGNITO_REGION });
import {userPool} from '../config/cognito.config.js';

import AmazonCognitoIdentity from 'amazon-cognito-identity-js';

class CognitoService {
    /**
     * Confirma la cuenta de un usuario con el código recibido por email
     * @param {string} email
     * @param {string} code
     * @returns {Promise<void>}
     */
    confirmUser(email, code) {
        return new Promise((resolve, reject) => {
            const userData = {
                Username: email,
                Pool: userPool
            };
            const cognitoUser = new AmazonCognitoIdentity.CognitoUser(userData);
            cognitoUser.confirmRegistration(code, true, (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            });
        });
    }

    /**
     * Reenvía el código de confirmación al email del usuario
     * @param {string} email
     * @returns {Promise<void>}
     */
    resendConfirmationCode(email) {
        return new Promise((resolve, reject) => {
            const userData = {
                Username: email,
                Pool: userPool
            };
            const cognitoUser = new AmazonCognitoIdentity.CognitoUser(userData);
            cognitoUser.resendConfirmationCode((err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            });
        });
    }

    /**
     * Autentica un usuario en Cognito y retorna los tokens si es exitoso
     * @param {string} email
     * @param {string} password
     * @returns {Promise<{accessToken: string, idToken: string, refreshToken: string}>}
     */
    loginUser(email, password) {
        return new Promise((resolve, reject) => {
            const authenticationDetails = new AmazonCognitoIdentity.AuthenticationDetails({
                Username: email,
                Password: password
            });
            const userData = {
                Username: email,
                Pool: userPool
            };
            const cognitoUser = new AmazonCognitoIdentity.CognitoUser(userData);
            cognitoUser.authenticateUser(authenticationDetails, {
                onSuccess: (result) => {
                    resolve({
                        accessToken: result.getAccessToken().getJwtToken(),
                        // idToken: result.getIdToken().getJwtToken(),
                        // refreshToken: result.getRefreshToken().getToken()
                    });
                },
                onFailure: (err) => {
                    reject(err);
                }
            });
        });
    }
    /**
     * Verifica si un usuario está activo en Cognito usando el SDK oficial de AWS (requiere permisos admin)
     * @param {string} email
     * @returns {Promise<{active: boolean, status: string}>}
     */
    async isCognitoUserActiveAdmin(email) {
        try {
            const command = new AdminGetUserCommand({
                UserPoolId: process.env.COGNITO_USER_POOL_ID,
                Username: email
            });
            const data = await cognitoClient.send(command);
            // UserStatus puede ser: CONFIRMED, UNCONFIRMED, ARCHIVED, COMPROMISED, etc.
            return {
                active: data.UserStatus === 'CONFIRMED',
                status: data.UserStatus
            };
        } catch (error) {
            if (error.name === 'UserNotFoundException') {
                return { active: false, status: 'NOT_FOUND' };
            }
            throw error;
        }
    }
    registreCongitoUser(email, password) {
        const attributeList = [
            new AmazonCognitoIdentity.CognitoUserAttribute({
                Name: 'email',
                Value: email
            })
        ];

        return new Promise((resolve, reject) => {
            userPool.signUp(email, password, attributeList, null, (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            });
        });
    }

    isCognitoUserActive(email) {
        return new Promise((resolve, reject) => {
            const userData = {
                Username: email,
                Pool: userPool
            };
            const cognitoUser = new AmazonCognitoIdentity.CognitoUser(userData);
            cognitoUser.getUserAttributes((err, attributes) => {
                if (err) {
                    if (err.code === 'UserNotFoundException') {
                        resolve({ active: false, status: 'NOT_FOUND' });
                    } else {
                        reject(err);
                    }
                } else {
                    // Buscar el atributo 'email_verified' y el estado
                    const emailVerified = attributes.find(attr => attr.getName() === 'email_verified');
                    // Si existe y es 'true', consideramos activo
                    resolve({
                        active: emailVerified && emailVerified.getValue() === 'true',
                        status: emailVerified ? 'CONFIRMED' : 'UNCONFIRMED'
                    });
                }
            });
        });
    }
}

export default new CognitoService();
