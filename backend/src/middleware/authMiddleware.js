import { verifyToken } from '../config/auth.js';
import { queryAsync } from '../database/init.js';

export async function authMiddleware(req, res, next) {
  try {
    const token = req.headers.authorization?.split(' ')[1] || 
                  req.cookies?.token || 
                  req.query?.token;

    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    // Get user from database
    const users = await queryAsync('SELECT * FROM users WHERE id = ?', [decoded.id]);
    if (users.length === 0) {
      return res.status(401).json({ error: 'User not found' });
    }

    req.user = users[0];
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(401).json({ error: 'Authentication failed' });
  }
}

export function optionalAuth(req, res, next) {
  try {
    const token = req.headers.authorization?.split(' ')[1] || 
                  req.cookies?.token || 
                  req.query?.token;

    if (token) {
      const decoded = verifyToken(token);
      if (decoded) {
        req.user = decoded;
      }
    }
  } catch (error) {
    console.error('Optional auth error:', error);
  }
  
  next();
}
