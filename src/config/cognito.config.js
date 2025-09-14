import dotenv from 'dotenv';
import AmazonCognitoIdentity from 'amazon-cognito-identity-js';

dotenv.config();


const poolData = {
    UserPoolId: process.env.COGNITO_USER_POOL_ID,
    ClientId: process.env.COGNITO_CLIENT_ID
};

export const userPool = new AmazonCognitoIdentity.CognitoUserPool(poolData);
