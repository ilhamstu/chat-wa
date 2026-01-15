import React, { useState, useEffect, useRef } from 'react'
import { io } from 'socket.io-client'
import { useAuth } from './context/AuthContext'
import Login from './components/Login'
import SessionList from './components/SessionList'
import ChatWindow from './components/ChatWindow'
import './App.css'

function App() {
    const { user, token, isAuthenticated, logout, loading: authLoading } = useAuth()
    const [sessions, setSessions] = useState([])
    const [selectedSession, setSelectedSession] = useState(null)
    const [messages, setMessages] = useState([])
    const [loading, setLoading] = useState(true)
    const socketRef = useRef(null)
    const apiUrl = 'http://localhost:3001'

    // Initialize Socket.IO connection with auth
    useEffect(() => {
        if (!isAuthenticated || !token) return

        socketRef.current = io(apiUrl, {
            reconnectionDelay: 1000,
            reconnection: true,
            reconnectionAttempts: 10,
            transports: ['websocket'],
            auth: {
                token: token
            }
        })

        socketRef.current.on('connect', () => {
            console.log('✅ Connected to server')
        })

        socketRef.current.on('message:new', (data) => {
            console.log('📨 New message:', data)
            if (selectedSession?.id === data.session_id) {
                setMessages((prev) => [...prev, {
                    id: data.id,
                    session_id: data.session_id,
                    sender: data.sender_type,
                    content: data.message,
                    message_type: data.message_type,
                    status: 'received',
                    timestamp: new Date(data.timestamp),
                }])
            }
            // Update session list
            fetchSessions()
        })

        socketRef.current.on('message:sent', (data) => {
            console.log('✅ Message sent:', data)
            setMessages((prev) =>
                prev.map((msg) =>
                    msg.id === data.id ? { ...msg, status: 'sent' } : msg
                )
            )
        })

        socketRef.current.on('session:update', (data) => {
            console.log('🔄 Session updated:', data)
            fetchSessions()
        })

        return () => {
            if (socketRef.current) {
                socketRef.current.disconnect()
            }
        }
    }, [selectedSession, isAuthenticated, token])

    // Fetch sessions
    const fetchSessions = async () => {
        if (!token) return

        try {
            const response = await fetch(`${apiUrl}/api/sessions`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            })
            const data = await response.json()
            setSessions(data.data || [])
        } catch (error) {
            console.error('Error fetching sessions:', error)
        } finally {
            setLoading(false)
        }
    }

    // Fetch messages for selected session
    const fetchMessages = async (sessionId) => {
        if (!token) return

        try {
            const response = await fetch(`${apiUrl}/api/messages?session_id=${sessionId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            })
            const data = await response.json()
            setMessages(data.data.map((msg) => ({
                ...msg,
                timestamp: new Date(msg.timestamp),
            })))

            // Join socket room for this session
            if (socketRef.current) {
                socketRef.current.emit('join:session', sessionId)
            }
        } catch (error) {
            console.error('Error fetching messages:', error)
        }
    }

    // Handle session selection
    const handleSelectSession = (session) => {
        setSelectedSession(session)
        fetchMessages(session.id)
    }

    // Send message
    const handleSendMessage = async (content) => {
        if (!selectedSession || !token) return

        try {
            const response = await fetch(`${apiUrl}/api/messages/send`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    session_id: selectedSession.id,
                    phone_number: selectedSession.phone_number,
                    content: content,
                }),
            })

            if (response.ok) {
                const data = await response.json()
                setMessages((prev) => [...prev, {
                    id: data.data.id,
                    session_id: selectedSession.id,
                    sender: 'admin',
                    content,
                    message_type: 'text',
                    status: 'sending',
                    timestamp: new Date(),
                }])
            }
        } catch (error) {
            console.error('Error sending message:', error)
        }
    }

    useEffect(() => {
        if (isAuthenticated) {
            fetchSessions()
        }
    }, [isAuthenticated, token])

    // Show login if not authenticated
    if (authLoading) {
        return (
            <div className="app-container loading">
                <div className="loading-spinner">Loading...</div>
            </div>
        )
    }

    if (!isAuthenticated) {
        return <Login />
    }

    return (
        <div className="app-container">
            <div className="app-header">
                <h1>💬 WhatsApp Chat System</h1>
                <div className="header-right">
                    <span className="user-info">👤 {user?.name}</span>
                    <button className="logout-btn" onClick={logout}>Logout</button>
                </div>
            </div>
            <div className="chat-wrapper">
                <SessionList
                    sessions={sessions}
                    selectedSession={selectedSession}
                    onSelectSession={handleSelectSession}
                    loading={loading}
                />
                <ChatWindow
                    session={selectedSession}
                    messages={messages}
                    onSendMessage={handleSendMessage}
                />
            </div>
        </div>
    )
}

export default App
