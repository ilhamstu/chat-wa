import React from 'react'
import './MessageList.css'

export default function MessageList({ messages }) {
    return (
        <div className="message-list">
            {messages.length === 0 ? (
                <div className="messages-empty">
                    <p>No messages yet</p>
                </div>
            ) : (
                messages.map((message) => (
                    <div
                        key={message.id}
                        className={`message ${message.sender === 'admin' ? 'sent' : 'received'}`}
                    >
                        <div className="message-bubble">
                            <p className="message-text">{message.content || message.message}</p>
                            <span className="message-time">
                                {new Date(message.timestamp).toLocaleTimeString([], {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                })}
                            </span>
                        </div>
                        {message.sender === 'admin' && (
                            <span className="message-status">
                                {message.status === 'sent' && '✓✓'}
                                {message.status === 'sending' && '✓'}
                                {message.status === 'failed' && '✗'}
                            </span>
                        )}
                    </div>
                ))
            )}
        </div>
    )
}
