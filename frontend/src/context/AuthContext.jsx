import React, { createContext, useState, useEffect, useCallback } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Load token from localStorage on mount
    useEffect(() => {
        const savedToken = localStorage.getItem('auth_token');
        if (savedToken) {
            setToken(savedToken);
            verifyToken(savedToken);
        } else {
            setLoading(false);
        }
    }, []);

    // Verify token with backend
    const verifyToken = useCallback(async (token) => {
        try {
            const response = await fetch('http://localhost:3001/auth/me', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                const data = await response.json();
                console.log('✅ Token verified, user loaded:', data.user?.email);
                setUser(data.user);
                setToken(token);
            } else {
                console.warn('⚠️ Token verification failed:', response.status);
                localStorage.removeItem('auth_token');
                setToken(null);
            }
        } catch (err) {
            console.error('Token verification error:', err);
            localStorage.removeItem('auth_token');
            setToken(null);
        } finally {
            setLoading(false);
        }
    }, []);

    // Handle Google OAuth callback
    const handleGoogleCallback = useCallback((token) => {
        console.log('✅ Token received from OAuth callback');
        localStorage.setItem('auth_token', token);
        setToken(token);
        verifyToken(token);
    }, [verifyToken]);

    // Logout
    const logout = useCallback(async () => {
        try {
            await fetch('http://localhost:3001/auth/logout', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            localStorage.removeItem('auth_token');
            setUser(null);
            setToken(null);
        }
    }, [token]);

    // Login with Google
    const loginWithGoogle = useCallback(() => {
        window.location.href = 'http://localhost:3001/auth/google';
    }, []);

    const value = {
        user,
        token,
        loading,
        error,
        loginWithGoogle,
        logout,
        handleGoogleCallback,
        isAuthenticated: !!user && !!token
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = React.useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
}
