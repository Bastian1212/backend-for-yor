
import jwt from 'jsonwebtoken';


/**
 * Decodifica un JWT y retorna el "sub" (Subject)
 * @param {string} token - El JWT completo
 * @returns {string|null} - El valor de "sub" o null si no existe
 */
export function getSubFromToken(token) {
  try {
    const decoded = jwt.decode(token);
    if (!decoded || !decoded.sub) {
      return null;
    }
    return decoded.sub;
  } catch (err) {
    console.error('Error al decodificar el token:', err.message);
    return null;
  }
}

/**
 * Extrae el userId del header Authorization
 * @param {object} req - Objeto request de Express
 * @returns {string|null} - El userId (sub) extraído del token o null si no existe
 */
export function getUserIdFromRequest(req) {
  const token = req.headers.authorization?.split(' ')[1];
  return getSubFromToken(token);
}
