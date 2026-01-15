import React from 'react'
import './SessionList.css'

export default function SessionList({ sessions, selectedSession, onSelectSession, loading }) {
    if (loading) {
        return (
            <div className="session-list">
                <div className="session-header">
                    <h2>Chats</h2>
                </div>
                <div className="loading">Loading sessions...</div>
            </div>
        )
    }

    return (
        <div className="session-list">
            <div className="session-header">
                <h2>Chats</h2>
                <button className="btn-new-chat" title="New Chat">+</button>
            </div>

            <div className="session-search">
                <input type="text" placeholder="Search sessions..." />
            </div>

            <div className="session-items">
                {sessions.length === 0 ? (
                    <div className="no-sessions">No chat sessions yet</div>
                ) : (
                    sessions.map((session) => (
                        <div
                            key={session.id}
                            className={`session-item ${selectedSession?.id === session.id ? 'active' : ''}`}
                            onClick={() => onSelectSession(session)}
                        >
                            <div className="session-avatar">
                                {session.contact_name?.[0] || session.phone_number?.[0] || '?'}
                            </div>
                            <div className="session-info">
                                <div className="session-name">
                                    {session.contact_name || session.phone_number || 'Unknown'}
                                </div>
                                <div className="session-last-message">
                                    {session.last_message || 'No messages yet'}
                                </div>
                            </div>
                            {session.last_message_time && (
                                <div className="session-time">
                                    {new Date(session.last_message_time).toLocaleTimeString([], {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                    })}
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
