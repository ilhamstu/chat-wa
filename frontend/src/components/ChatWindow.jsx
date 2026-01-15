import React, { useState, useEffect, useRef } from 'react'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import './ChatWindow.css'

export default function ChatWindow({ session, messages, onSendMessage }) {
    const messagesEndRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    if (!session) {
        return (
            <div className="chat-window empty">
                <div className="empty-state">
                    <div className="empty-icon">💬</div>
                    <h2>No chat selected</h2>
                    <p>Select a conversation to start messaging</p>
                </div>
            </div>
        )
    }

    return (
        <div className="chat-window">
            <div className="chat-header">
                <div className="chat-header-info">
                    <div className="chat-avatar">
                        {session.contact_name?.[0] || session.phone_number?.[0] || '?'}
                    </div>
                    <div>
                        <div className="chat-title">
                            {session.contact_name || session.phone_number || 'Unknown'}
                        </div>
                        <div className="chat-status">Active</div>
                    </div>
                </div>
                <div className="chat-header-actions">
                    <button className="icon-btn">🔍</button>
                    <button className="icon-btn">⋮</button>
                </div>
            </div>

            <MessageList messages={messages} />

            <div ref={messagesEndRef} />

            <MessageInput onSendMessage={onSendMessage} />
        </div>
    )
}
