import React, { useState } from 'react'
import './MessageInput.css'

export default function MessageInput({ onSendMessage }) {
    const [message, setMessage] = useState('')
    const [sending, setSending] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!message.trim()) return

        setSending(true)
        try {
            await onSendMessage(message)
            setMessage('')
        } finally {
            setSending(false)
        }
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSubmit(e)
        }
    }

    return (
        <form className="message-input" onSubmit={handleSubmit}>
            <button type="button" className="input-btn" title="Attach file">
                📎
            </button>

            <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                className="input-field"
                rows={1}
                disabled={sending}
            />

            <button type="button" className="input-btn" title="Emoji">
                😊
            </button>

            <button
                type="submit"
                className="input-btn send"
                title="Send"
                disabled={!message.trim() || sending}
            >
                {sending ? '⏳' : '➤'}
            </button>
        </form>
    )
}
