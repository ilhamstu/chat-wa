import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { v4 as uuidv4 } from 'uuid';
import { queryAsync, executeAsync } from '../database/init.js';
import jwt from 'jsonwebtoken';

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const GOOGLE_CALLBACK_URL = process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3001/auth/google/callback';
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export function configurePassport() {
  // Only configure Google Strategy if credentials are provided
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
    console.warn('⚠️  Google OAuth credentials not configured. OAuth login will not work.');
    console.warn('⚠️  Please set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env file');
    return;
  }

  passport.use(
    new GoogleStrategy(
      {
        clientID: GOOGLE_CLIENT_ID,
        clientSecret: GOOGLE_CLIENT_SECRET,
        callbackURL: GOOGLE_CALLBACK_URL
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          const email = profile.emails[0].value;
          
          // Check if user exists in database (REGISTERED ONLY)
          const users = await queryAsync(
            'SELECT * FROM users WHERE google_id = ? OR email = ?',
            [profile.id, email]
          );

          if (users.length === 0) {
            // User not registered - reject login
            console.warn(`❌ Login attempt by unregistered user: ${email}`);
            return done(new Error('User not found. Please contact administrator for registration.'));
          }

          let user = users[0];

          // Check if user is active
          if (!user.is_active) {
            console.warn(`❌ Login attempt by inactive user: ${email}`);
            return done(new Error('User account is disabled. Please contact administrator.'));
          }

          // Update google_id if it changed
          if (!user.google_id) {
            await executeAsync(
              'UPDATE users SET google_id = ? WHERE id = ?',
              [profile.id, user.id]
            );
          }

          // Generate JWT token with role
          const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '7d' }
          );

          return done(null, { ...user, token });
        } catch (error) {
          return done(error);
        }
      }
    )
  );

  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id, done) => {
    try {
      const users = await queryAsync('SELECT * FROM users WHERE id = ?', [id]);
      done(null, users[0]);
    } catch (error) {
      done(error);
    }
  });
}

export function generateToken(userId, email) {
  return jwt.sign(
    { id: userId, email: email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}
