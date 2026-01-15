import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
    const { loginWithGoogle, handleGoogleCallback } = useAuth();

    useEffect(() => {
        // Check if we have a token in URL from OAuth callback (search or hash)
        const params = new URLSearchParams(window.location.search);
        let token = params.get('token');

        // Also check hash params (more reliable for OAuth callbacks)
        if (!token) {
            const hashParams = new URLSearchParams(window.location.hash.substring(1));
            token = hashParams.get('token');
        }

        if (token) {
            console.log('🔐 OAuth callback received, processing token...');
            handleGoogleCallback(token);
            // Clean up URL
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }, [handleGoogleCallback]);

    return (
        <div className="login-container">
            <div className="login-box">
                <div className="login-header">
                    <h1>🚀 WhatsApp Chat System</h1>
                    <p>Sign in with your Google account to continue</p>
                </div>

                <div className="login-content">
                    <button className="google-login-btn" onClick={loginWithGoogle}>
                        <svg className="google-icon" viewBox="0 0 24 24" width="24" height="24">
                            <path fill="#1F2937" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Sign in with Google
                    </button>
                </div>

                <div className="login-footer">
                    <p className="privacy-text">
                        By signing in, you agree to our Terms of Service and Privacy Policy
                    </p>
                </div>
            </div>
        </div>
    );
}
