# WhatsApp Chat System - Frontend UI

## Daftar Isi
- [Pengantar](#pengantar)
- [Prasyarat](#prasyarat)
- [Instalasi](#instalasi)
- [Menjalankan Development Server](#menjalankan-development-server)
- [Build untuk Production](#build-untuk-production)
- [Struktur Project](#struktur-project)
- [Teknologi & Dependencies](#teknologi--dependencies)
- [Komponen Utama](#komponen-utama)
- [State Management](#state-management)
- [API Integration](#api-integration)
- [Styling](#styling)
- [Troubleshooting](#troubleshooting)

---

## Pengantar

Frontend WhatsApp Chat System adalah aplikasi React.js modern yang menyediakan interface user-friendly untuk sistem chat realtime. Aplikasi ini menggunakan Vite sebagai build tool dan Socket.IO untuk komunikasi realtime dengan backend.

**Technology Stack:**
- React.js (UI Framework)
- Vite (Build Tool)
- Socket.IO Client (Realtime Communication)
- Axios (HTTP Client)
- Context API (State Management)
- CSS3 (Styling)
- date-fns (Date Formatting)

---

## Prasyarat

Sebelum memulai, pastikan Anda telah menginstal:
- **Node.js** v14+ dan npm
- **Git**
- Backend server sudah running di `http://localhost:3001`

Verifikasi instalasi:
```bash
node --version
npm --version
```

---

## Instalasi

### 1. Clone Repository dan Masuk ke Folder Frontend
```bash
cd whatsapp-chat-system/frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Verifikasi Installation
```bash
npm list
```

---

## Menjalankan Development Server

### Start Development Server
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

**Features:**
- Hot Module Replacement (HMR) - refresh otomatis saat ada perubahan
- Source maps untuk debugging
- Proxy API ke backend di port 3001

### Development Server dengan Backend

Buka 2 terminal:

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

Akses aplikasi di `http://localhost:5173`

---

## Build untuk Production

### Build Optimized
```bash
npm run build
```

Output akan disimpan di folder `dist/`

### Preview Production Build
```bash
npm run preview
```

Akses preview di `http://localhost:4173`

### Deploy ke Server

1. Build aplikasi:
```bash
npm run build
```

2. Upload folder `dist/` ke web server
3. Configure web server untuk serve `index.html` untuk semua routes (SPA)

**Example Nginx Config:**
```nginx
server {
  listen 80;
  server_name your-domain.com;
  root /var/www/whatsapp-chat/dist;
  
  location / {
    try_files $uri $uri/ /index.html;
  }
  
  location /api {
    proxy_pass http://backend-server:3001;
  }
}
```

---

## Struktur Project

```
frontend/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── Sidebar.jsx      # Left sidebar
│   │   ├── ChatWindow.jsx   # Main chat area
│   │   ├── MessageList.jsx  # Messages container
│   │   ├── MessageItem.jsx  # Single message
│   │   ├── InputBox.jsx     # Message input
│   │   ├── UserList.jsx     # Active users list
│   │   ├── SessionCard.jsx  # Session preview card
│   │   ├── Modal.jsx        # Generic modal component
│   │   ├── Loader.jsx       # Loading spinner
│   │   └── Avatar.jsx       # User avatar component
│   │
│   ├── pages/               # Page components
│   │   ├── LoginPage.jsx    # Login/Register page
│   │   ├── HomePage.jsx     # Home page
│   │   ├── ChatPage.jsx     # Chat/Dashboard page
│   │   ├── ProfilePage.jsx  # User profile page
│   │   └── AdminPage.jsx    # Admin dashboard
│   │
│   ├── context/             # React Context for state
│   │   ├── AuthContext.jsx  # Authentication context
│   │   ├── ChatContext.jsx  # Chat data context
│   │   └── UIContext.jsx    # UI state context
│   │
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.js       # Authentication hook
│   │   ├── useSocket.js     # Socket.IO hook
│   │   ├── useFetch.js      # Data fetching hook
│   │   ├── useLocalStorage.js  # Local storage hook
│   │   └── useWindowSize.js    # Window size hook
│   │
│   ├── services/            # API service layer
│   │   ├── api.js           # Axios instance & config
│   │   ├── authService.js   # Auth API calls
│   │   ├── chatService.js   # Chat API calls
│   │   ├── userService.js   # User API calls
│   │   ├── socketService.js # Socket.IO setup
│   │   └── storageService.js # Local storage utilities
│   │
│   ├── styles/              # Global styles
│   │   ├── variables.css    # CSS variables & colors
│   │   ├── typography.css   # Font & text styles
│   │   └── utilities.css    # Utility classes
│   │
│   ├── App.jsx              # Root component
│   ├── App.css              # App styles
│   ├── main.jsx             # Entry point
│   ├── index.css            # Global styles
│   └── config.js            # App configuration
│
├── public/                  # Static assets
│   └── favicon.ico
│
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── package.json
└── .env.example
```

---

## Teknologi & Dependencies

### Core Dependencies

| Package | Version | Fungsi |
|---------|---------|--------|
| `react` | ^18.2.0 | UI Framework |
| `react-dom` | ^18.2.0 | React DOM rendering |
| `socket.io-client` | ^4.6.1 | Realtime communication |
| `axios` | ^1.6.2 | HTTP client |
| `date-fns` | ^2.30.0 | Date formatting |

### Dev Dependencies

| Package | Version | Fungsi |
|---------|---------|--------|
| `vite` | ^5.0.8 | Build tool & dev server |
| `@vitejs/plugin-react` | ^4.2.1 | React plugin for Vite |
| `@types/react` | ^18.2.43 | Type definitions |
| `@types/react-dom` | ^18.2.17 | Type definitions |

---

## Komponen Utama

### Komponen Layout

**Navbar.jsx**
- Logo & branding
- User profile dropdown
- Notification badge
- Logout button

**Sidebar.jsx**
- Session list
- Create session button
- Search sessions
- Settings

**ChatWindow.jsx**
- Header dengan info session
- Message list area
- Input box
- User list di session

### Komponen Chat

**MessageList.jsx**
```jsx
- Render messages
- Auto-scroll ke pesan terbaru
- Load history saat scroll up
```

**MessageItem.jsx**
```jsx
- Single message display
- Sender info & avatar
- Timestamp
- Read status indicator
- Context menu (edit, delete)
```

**InputBox.jsx**
```jsx
- Text input field
- Send button
- Attach file button (opsional)
- Typing indicator
- Emoji picker (opsional)
```

### Modal & Dialog

**Modal.jsx**
```jsx
- Generic modal component
- Header, body, footer sections
- Close button
- Reusable untuk berbagai popup
```

**Loader.jsx**
```jsx
- Loading spinner
- Full page loader
- Skeleton loader untuk content
```

---

## State Management

### Auth Context
Mengelola:
- User login status
- User profile data
- JWT token
- User role & permissions

```javascript
const { user, isLoggedIn, login, logout, signup } = useAuth();
```

### Chat Context
Mengelola:
- List of sessions
- Current session
- Messages
- Active users

```javascript
const { 
  sessions, 
  currentSession, 
  messages,
  sendMessage, 
  createSession 
} = useChat();
```

### UI Context
Mengelola:
- Theme (light/dark)
- Sidebar visibility
- Modal states
- Notifications

```javascript
const { 
  isDarkMode, 
  showSidebar, 
  toggleDarkMode,
  openModal 
} = useUI();
```

---

## API Integration

### Configuration

File `src/services/api.js`:
```javascript
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Auth Service
```javascript
// src/services/authService.js
export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
  refreshToken: () => api.post('/auth/refresh-token'),
};
```

### Chat Service
```javascript
// src/services/chatService.js
export const chatService = {
  getSessions: () => api.get('/sessions'),
  getMessages: (sessionId) => api.get(`/messages/${sessionId}`),
  sendMessage: (sessionId, content) => 
    api.post('/messages', { sessionId, content }),
  createSession: (participantIds) => 
    api.post('/sessions', { participantIds }),
};
```

### API Call Example
```javascript
// Di komponen
import { chatService } from '../services/chatService';

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await chatService.getMessages(sessionId);
        setMessages(response.data.messages);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchMessages();
  }, [sessionId]);
}
```

---

## Socket.IO Integration

### Setup Connection

```javascript
// src/services/socketService.js
import io from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:3001';

export const socket = io(SOCKET_URL, {
  auth: {
    token: localStorage.getItem('token'),
  },
});

export const socketService = {
  connect: () => socket.connect(),
  disconnect: () => socket.disconnect(),
  
  // Event listeners
  onMessageNew: (callback) => socket.on('message:new', callback),
  onUserOnline: (callback) => socket.on('user:online', callback),
  onUserTyping: (callback) => socket.on('user:typing', callback),
  
  // Event emitters
  sendMessage: (data) => socket.emit('message:send', data),
  startTyping: (sessionId) => socket.emit('message:typing', { sessionId, isTyping: true }),
  stopTyping: (sessionId) => socket.emit('message:typing', { sessionId, isTyping: false }),
};
```

### Custom Hook untuk Socket

```javascript
// src/hooks/useSocket.js
import { useEffect, useState } from 'react';
import { socket } from '../services/socketService';

export function useSocket(eventName, callback) {
  useEffect(() => {
    socket.on(eventName, callback);
    return () => socket.off(eventName);
  }, [eventName, callback]);
}
```

---

## Styling

### CSS Variables

File `src/styles/variables.css`:
```css
:root {
  /* Colors */
  --primary-color: #075E54;
  --secondary-color: #25D366;
  --dark-color: #1F2C34;
  --light-color: #FFFFFF;
  --gray-color: #ECE5DD;
  
  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  
  /* Typography */
  --font-family: 'Segoe UI', Tahoma, sans-serif;
  --font-size-sm: 12px;
  --font-size-md: 14px;
  --font-size-lg: 16px;
}
```

### BEM Naming Convention

```css
/* Block */
.chat-window {
  padding: 20px;
}

/* Element */
.chat-window__header {
  border-bottom: 1px solid #ddd;
}

/* Modifier */
.chat-window--dark {
  background: #1a1a1a;
}
```

### Responsive Design

```css
/* Mobile first approach */
.container {
  padding: 10px;
  font-size: 14px;
}

@media (min-width: 768px) {
  .container {
    padding: 20px;
    font-size: 16px;
  }
}

@media (min-width: 1024px) {
  .container {
    padding: 30px;
    max-width: 1200px;
  }
}
```

---

## Environment Configuration

Copy `.env.example` ke `.env`:
```bash
cp .env.example .env
```

Edit dan sesuaikan:
```env
# API Configuration
VITE_API_URL=http://localhost:3001/api
VITE_SOCKET_URL=http://localhost:3001

# App Configuration
VITE_APP_NAME=WhatsApp Chat System
VITE_APP_VERSION=1.0.0

# Feature Flags
VITE_ENABLE_DARK_MODE=true
VITE_ENABLE_FILE_UPLOAD=true
VITE_MAX_FILE_SIZE=5242880

# Google OAuth
VITE_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```

---

## Development Workflow

### File Structure Best Practices

1. **Keep components small** - One component per file
2. **Use descriptive names** - Component names harus jelas
3. **Organize imports** - External packages → Services → Components
4. **Extract logic to hooks** - Reusable logic ke custom hooks

### Component Template

```javascript
import React, { useState, useEffect } from 'react';
import './ComponentName.css';

/**
 * ComponentName - Brief description
 * @param {Object} props - Component props
 * @returns {JSX.Element}
 */
function ComponentName({ prop1, prop2 }) {
  const [state, setState] = useState('initial');

  useEffect(() => {
    // Side effects here
  }, []);

  const handleAction = () => {
    // Handle action
  };

  return (
    <div className="component-name">
      {/* JSX here */}
    </div>
  );
}

export default ComponentName;
```

---

## Performance Optimization

### Code Splitting
```javascript
import { lazy, Suspense } from 'react';

const ChatPage = lazy(() => import('./pages/ChatPage'));

function App() {
  return (
    <Suspense fallback={<Loader />}>
      <ChatPage />
    </Suspense>
  );
}
```

### Memoization
```javascript
import { memo, useCallback } from 'react';

const MessageItem = memo(({ message, onDelete }) => {
  const handleDelete = useCallback(() => {
    onDelete(message.id);
  }, [message.id, onDelete]);

  return (
    <div className="message-item">
      {/* Content */}
    </div>
  );
});
```

---

## Troubleshooting

### Port 5173 Sudah Digunakan
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5173
kill -9 <PID>
```

### API Connection Error
- Pastikan backend running di `http://localhost:3001`
- Verifikasi `VITE_API_URL` di `.env`
- Check console untuk error messages

### Hot Module Replacement Tidak Bekerja
```bash
# Clear cache dan reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Build Size Terlalu Besar
- Analyze bundle: `npm run build -- --analyze`
- Use code splitting untuk lazy load components
- Remove unused dependencies

### Socket.IO Connection Issues
- Pastikan backend CORS dikonfigurasi dengan benar
- Check browser console untuk connection errors
- Verify token di localStorage

### Performance Issues

Gunakan React DevTools Profiler:
1. Open DevTools → Profiler tab
2. Record user interactions
3. Identifikasi slow components
4. Optimize dengan `useMemo`, `useCallback`, atau memoization

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari 12+
- Edge (latest)

---

## Deployment Checklist

- [ ] Build aplikasi dengan `npm run build`
- [ ] Test production build dengan `npm run preview`
- [ ] Update environment variables di server
- [ ] Setup HTTPS/SSL certificate
- [ ] Configure CORS di backend untuk production domain
- [ ] Setup CDN untuk static assets (opsional)
- [ ] Enable gzip compression
- [ ] Setup error tracking (e.g., Sentry)
- [ ] Monitor performance metrics

---

## Useful Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Socket.IO Client](https://socket.io/docs/v4/client-api/)
- [Axios Documentation](https://axios-http.com)
- [date-fns Documentation](https://date-fns.org)

---

## Support & Kontribusi

Untuk issues atau pertanyaan, silakan buat issue di repository.

---

**Last Updated:** January 2026
