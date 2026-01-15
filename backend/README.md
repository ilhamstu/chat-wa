# WhatsApp Chat System - Backend API

## Daftar Isi
- [Pengantar](#pengantar)
- [Prasyarat](#prasyarat)
- [Instalasi](#instalasi)
- [Konfigurasi](#konfigurasi)
- [Menjalankan Server](#menjalankan-server)
- [Struktur Project](#struktur-project)
- [API Endpoints](#api-endpoints)
- [Fitur Realtime](#fitur-realtime)
- [Database](#database)
- [Autentikasi](#autentikasi)
- [Troubleshooting](#troubleshooting)

---

## Pengantar

Backend WhatsApp Chat System adalah server Express.js yang menyediakan REST API dan fitur realtime menggunakan Socket.IO. Sistem ini mendukung autentikasi Google OAuth, manajemen pesan, dan komunikasi realtime antara pengguna.

**Technology Stack:**
- Node.js (Runtime)
- Express.js (Framework)
- Socket.IO (Realtime Communication)
- MySQL (Database)
- Passport.js (Authentication)
- JWT (Token Management)

---

## Prasyarat

Sebelum memulai, pastikan Anda telah menginstal:
- **Node.js** v14+ dan npm
- **MySQL** v5.7+ atau MySQL 8.0+
- **Git**

Verifikasi instalasi:
```bash
node --version
npm --version
mysql --version
```

---

## Instalasi

### 1. Clone Repository dan Masuk ke Folder Backend
```bash
cd whatsapp-chat-system/backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Database
Buat database MySQL:
```bash
mysql -u root -p
```

Di MySQL shell, jalankan:
```sql
CREATE DATABASE whatsapp_chat;
USE whatsapp_chat;
```

Kemudian jalankan migrasi database:
```bash
node migrate-db.js
```

### 4. Seed Data Admin (Opsional)
Untuk membuat admin user default:
```bash
node seed-admin.js
```

---

## Konfigurasi

### Setup Environment Variables

Copy file `.env.example` ke `.env`:
```bash
cp .env.example .env
```

Edit `.env` dan sesuaikan nilai-nilai berikut:

```env
# Server Configuration
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# MySQL Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=whatsapp_chat

# Google OAuth Configuration
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3001/auth/google/callback

# JWT & Session Security
JWT_SECRET=your_jwt_secret_key_change_in_production
SESSION_SECRET=your_session_secret_change_in_production

# WhatsApp API (Opsional)
WHATSAPP_API_URL=https://api.whatsapp.com
WHATSAPP_API_KEY=your_whatsapp_api_key
```

### Google OAuth Setup

1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat OAuth 2.0 credentials (Web Application)
3. Set Authorized redirect URIs ke `http://localhost:3001/auth/google/callback`
4. Copy Client ID dan Client Secret ke `.env`

---

## Menjalankan Server

### Development Mode
Dengan auto-reload menggunakan Nodemon:
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

Server akan berjalan di `http://localhost:3001`

---

## Struktur Project

```
backend/
├── src/
│   ├── config/              # Konfigurasi aplikasi
│   │   ├── auth.js          # Passport.js configuration
│   │   ├── database.js      # Database connection config
│   │   └── constants.js     # Konstanta aplikasi
│   │
│   ├── controllers/         # Business logic
│   │   ├── authController.js     # Autentikasi
│   │   ├── messageController.js  # Manajemen pesan
│   │   ├── sessionController.js  # Manajemen session
│   │   └── adminController.js    # Admin operations
│   │
│   ├── models/              # Database models & queries
│   │   ├── User.js          # User model
│   │   ├── Message.js       # Message model
│   │   ├── Session.js       # Session model
│   │   └── Admin.js         # Admin model
│   │
│   ├── routes/              # API routes
│   │   ├── auth.js          # Auth endpoints
│   │   ├── messages.js      # Message endpoints
│   │   ├── sessions.js      # Session endpoints
│   │   ├── webhook.js       # Webhook endpoints
│   │   └── admin.js         # Admin endpoints
│   │
│   ├── middleware/          # Custom middlewares
│   │   ├── auth.js          # Authentication middleware
│   │   ├── validation.js    # Input validation
│   │   ├── errorHandler.js  # Error handling
│   │   └── cors.js          # CORS configuration
│   │
│   ├── services/            # External service integration
│   │   ├── whatsappService.js  # WhatsApp API calls
│   │   ├── emailService.js     # Email sending
│   │   └── notificationService.js
│   │
│   ├── database/            # Database setup & utilities
│   │   ├── init.js          # Database initialization
│   │   ├── connection.js    # MySQL connection pool
│   │   └── schema.sql       # Database schema
│   │
│   ├── realtime/            # Socket.IO handlers
│   │   ├── socket.js        # Socket.IO setup
│   │   ├── events.js        # Event handlers
│   │   └── namespaces.js    # Socket namespaces
│   │
│   └── utils/               # Utility functions
│       ├── validators.js    # Data validation helpers
│       ├── helpers.js       # General utilities
│       └── logger.js        # Logging utility
│
├── data/                    # Data files & backups
├── init-db.js              # Database initialization script
├── migrate-db.js           # Database migration script
├── seed-admin.js           # Seed admin user
├── server.js               # Entry point
├── package.json
├── .env.example
└── .env                    # Environment variables (jangan commit!)
```

---

## API Endpoints

### Authentication (`/auth`)
```
POST   /auth/login              - Login dengan email & password
POST   /auth/register           - Register user baru
POST   /auth/logout             - Logout user
GET    /auth/google             - Google OAuth login
GET    /auth/google/callback    - Google OAuth callback
POST   /auth/refresh-token      - Refresh JWT token
GET    /auth/profile            - Get user profile
```

### Messages (`/api/messages`)
```
GET    /api/messages                    - Get semua pesan
GET    /api/messages/:sessionId         - Get pesan by session
POST   /api/messages                    - Send pesan baru
PUT    /api/messages/:messageId         - Update pesan
DELETE /api/messages/:messageId         - Delete pesan
```

### Sessions (`/api/sessions`)
```
GET    /api/sessions                    - Get semua session
GET    /api/sessions/:sessionId         - Get detail session
POST   /api/sessions                    - Create session baru
PUT    /api/sessions/:sessionId         - Update session
DELETE /api/sessions/:sessionId         - Delete session
POST   /api/sessions/:sessionId/archive - Archive session
```

### Admin (`/api/admin`)
```
GET    /api/admin/users                 - Get all users
GET    /api/admin/users/:userId         - Get user detail
DELETE /api/admin/users/:userId         - Delete user
PUT    /api/admin/users/:userId/role    - Update user role
GET    /api/admin/analytics             - Get system analytics
GET    /api/admin/logs                  - Get system logs
```

### Webhooks (`/webhook`)
```
POST   /webhook/whatsapp               - WhatsApp webhook endpoint
POST   /webhook/events                 - System events
```

---

## Fitur Realtime

### Socket.IO Events

**Client → Server (Emit)**
```javascript
// Connection
socket.emit('user:connect', { userId, sessionId })
socket.emit('user:disconnect', { userId })

// Messaging
socket.emit('message:send', { sessionId, message, timestamp })
socket.emit('message:typing', { sessionId, isTyping })
socket.emit('message:read', { messageId })

// Session
socket.emit('session:create', { participantIds })
socket.emit('session:join', { sessionId })
socket.emit('session:leave', { sessionId })
```

**Server → Client (On)**
```javascript
// Messages
socket.on('message:new', (data) => {...})
socket.on('message:updated', (data) => {...})
socket.on('message:deleted', (data) => {...})

// Status
socket.on('user:online', (userId) => {...})
socket.on('user:offline', (userId) => {...})
socket.on('user:typing', (data) => {...})

// Session
socket.on('session:updated', (data) => {...})
socket.on('session:participants', (data) => {...})
```

---

## Database

### Schema Overview

**Users Table**
- `id` (UUID, Primary Key)
- `email` (VARCHAR, UNIQUE)
- `password` (VARCHAR, encrypted)
- `name` (VARCHAR)
- `phone` (VARCHAR)
- `role` (ENUM: user, admin)
- `avatar` (VARCHAR)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

**Messages Table**
- `id` (UUID, Primary Key)
- `session_id` (FK to Sessions)
- `sender_id` (FK to Users)
- `content` (TEXT)
- `message_type` (ENUM: text, image, file, audio)
- `attachment_url` (VARCHAR)
- `is_read` (BOOLEAN)
- `read_at` (TIMESTAMP)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

**Sessions Table**
- `id` (UUID, Primary Key)
- `name` (VARCHAR)
- `description` (TEXT)
- `created_by` (FK to Users)
- `is_archived` (BOOLEAN)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

**Session_Participants Table**
- `session_id` (FK to Sessions)
- `user_id` (FK to Users)
- `joined_at` (TIMESTAMP)

### Database Commands

**Lihat struktur tabel:**
```bash
mysql -u root -p whatsapp_chat -e "DESCRIBE users;"
```

**Backup database:**
```bash
mysqldump -u root -p whatsapp_chat > backup.sql
```

**Restore database:**
```bash
mysql -u root -p whatsapp_chat < backup.sql
```

---

## Autentikasi

### JWT Token

Token JWT dihasilkan saat login dan disimpan di client (localStorage atau cookies).

**Token Structure:**
```
Header: { alg: "HS256", typ: "JWT" }
Payload: { userId, email, role, iat, exp }
Signature: HMAC-SHA256
```

**Token Expiration:** 24 jam (default)

### Middleware Autentikasi

Untuk melindungi routes, gunakan middleware:

```javascript
import { authenticateToken } from './src/middleware/auth.js';

app.get('/api/protected', authenticateToken, (req, res) => {
  // req.user berisi decoded JWT
  res.json({ user: req.user });
});
```

### Google OAuth Flow

1. User klik "Login dengan Google"
2. Redirect ke `/auth/google`
3. Google menampilkan consent screen
4. Redirect ke `/auth/google/callback` dengan code
5. Server tukar code dengan access token
6. Buat/update user di database
7. Redirect ke frontend dengan session

---

## Error Handling

Semua errors dikembalikan dalam format standard:

```json
{
  "success": false,
  "message": "Error message",
  "error": {
    "code": "ERROR_CODE",
    "details": {}
  }
}
```

**Common Error Codes:**
- `INVALID_CREDENTIALS` - Login gagal
- `TOKEN_EXPIRED` - JWT token sudah expired
- `UNAUTHORIZED` - User tidak authorized
- `NOT_FOUND` - Resource tidak ditemukan
- `VALIDATION_ERROR` - Input validation gagal
- `SERVER_ERROR` - Server error

---

## Troubleshooting

### Port Sudah Digunakan
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3001
kill -9 <PID>
```

### Database Connection Error
- Pastikan MySQL service running
- Verifikasi DB credentials di `.env`
- Cek MySQL user privileges:
```bash
mysql -u root -p -e "SHOW GRANTS FOR 'your_user'@'localhost';"
```

### CORS Error
- Pastikan `FRONTEND_URL` di `.env` sesuai dengan URL frontend
- Verifikasi CORS configuration di `server.js`

### Socket.IO Connection Failed
- Pastikan frontend mengarah ke server yang benar
- Cek firewall/port blocking
- Verifikasi CORS settings di Socket.IO

### Email/WhatsApp Integration Issues
- Pastikan API credentials valid
- Cek network connectivity
- Review logs di console

---

## Development Tips

### Debugging dengan Console Logs
```javascript
console.log('Info:', data);
console.error('Error:', error);
console.warn('Warning:', issue);
```

### Testing API dengan cURL
```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password"}'
```

### Monitoring dengan Nodemon
Automatically restart server saat ada perubahan file:
```bash
npm run dev
```

---

## Production Deployment

### Pre-Deployment Checklist
- [ ] Set `NODE_ENV=production` di `.env`
- [ ] Update `FRONTEND_URL` dengan production URL
- [ ] Ubah semua secrets di `.env`
- [ ] Setup SSL/TLS certificates
- [ ] Configure database backups
- [ ] Setup monitoring & logging
- [ ] Review security settings

### Build & Deploy
```bash
npm install
npm start
```

---

## Support & Kontribusi

Untuk issues atau pertanyaan, silakan buat issue di repository.

---

**Last Updated:** January 2026
