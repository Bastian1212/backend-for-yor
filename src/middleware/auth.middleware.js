import jwt from 'jsonwebtoken';
import jwkToPem from 'jwk-to-pem';
import axios from 'axios';

const poolId = process.env.COGNITO_USER_POOL_ID;
const region = process.env.COGNITO_REGION;
let pems = null;

async function getPems() {
  const url = `https://cognito-idp.${region}.amazonaws.com/${poolId}/.well-known/jwks.json`;
  const { data } = await axios.get(url);
  const newPems = {};
  data.keys.forEach(key => {
    newPems[key.kid] = jwkToPem(key);
  });
  pems = newPems;
}

export const authenticate = async (req, res, next) => {
  try {
    if (!pems) await getPems();

    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'Token requerido' });

    // Permite "Bearer token" o solo "token"
    const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;
    if (!token) return res.status(401).json({ error: 'Token requerido' });

    const decodedHeader = jwt.decode(token, { complete: true });
    if (!decodedHeader || !decodedHeader.header || !decodedHeader.header.kid) {
      return res.status(401).json({ error: 'Token inválido' });
    }

    const pem = pems[decodedHeader.header.kid];
    if (!pem) return res.status(401).json({ error: 'Token inválido (kid no encontrado)' });

    jwt.verify(token, pem, (err, decoded) => {
      if (err) return res.status(401).json({ error: 'Token inválido' });

      req.user = {
        cognitoId: decoded.sub,
        email: decoded.email
      };

      next();
    });
  } catch (error) {
    return res.status(500).json({ error: 'Error de autenticación', details: error.message });
  }
};