import { verifyToken } from '../config/auth.js';

/**
 * Middleware to check user role
 * Usage: router.post('/admin', requireRole('admin'), handler)
 */
export function requireRole(requiredRole) {
  return (req, res, next) => {
    try {
      const token = req.headers.authorization?.split(' ')[1];
      
      if (!token) {
        return res.status(401).json({ error: 'No token provided' });
      }

      const decoded = verifyToken(token);
      if (!decoded) {
        return res.status(401).json({ error: 'Invalid or expired token' });
      }

      // Check if user has required role
      if (decoded.role !== requiredRole && requiredRole !== 'any') {
        console.warn(`❌ Unauthorized access: ${decoded.email} (role: ${decoded.role}) tried to access ${requiredRole} resource`);
        return res.status(403).json({ error: 'Insufficient permissions' });
      }

      // Attach decoded token to request for use in handlers
      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({ error: 'Token verification failed' });
    }
  };
}

/**
 * Middleware to allow only admin users
 */
export function adminOnly(req, res, next) {
  return requireRole('admin')(req, res, next);
}
