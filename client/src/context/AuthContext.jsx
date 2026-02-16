import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Mock Login for Hackathon Demo if Firebase fails or is not configured
    const mockLogin = (role) => {
        const mockUser = {
            uid: 'mock-uid-' + Math.random(),
            email: `${role}@example.com`,
            displayName: `Demo ${role}`,
            role: role
        };
        setCurrentUser(mockUser);
        localStorage.setItem('mockUser', JSON.stringify(mockUser));
    };

    const logout = () => {
        signOut(auth).catch(err => console.log('Firebase Logout Error', err));
        setCurrentUser(null);
        localStorage.removeItem('mockUser');
    };

    useEffect(() => {
        // Check local storage for mock user first
        const storedUser = localStorage.getItem('mockUser');
        if (storedUser) {
            setCurrentUser(JSON.parse(storedUser));
            setLoading(false);
            return;
        }

        // Safety timeout in case Firebase hangs (e.g., missing config)
        const timeoutId = setTimeout(() => {
            if (loading) {
                console.log("Auth timeout - defaulting to mock mode");
                setLoading(false);
            }
        }, 800);

        let unsubscribe;
        try {
            // Check if auth is a real Firebase Auth instance (has 'currentUser' prop at least)
            if (auth && typeof onAuthStateChanged === 'function' && auth.app) {
                unsubscribe = onAuthStateChanged(auth, (user) => {
                    setCurrentUser(user);
                    setLoading(false);
                    clearTimeout(timeoutId);
                });
            } else {
                console.warn("AuthContext: Firebase Auth not available/mocked. Skipping observer.");
                setLoading(false);
                clearTimeout(timeoutId);
            }
        } catch (error) {
            console.warn("Firebase Auth disabled/failed (using mock mode)", error);
            setLoading(false);
        }

        return () => {
            if (unsubscribe) unsubscribe();
            clearTimeout(timeoutId);
        };
    }, []);

    const value = {
        currentUser,
        mockLogin,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {loading ? (
                <div className="min-h-screen bg-white flex items-center justify-center text-gray-900">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-12 h-12 border-4 border-blood-600 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-blood-600 font-bold animate-pulse">Initializing BloodPing...</p>
                    </div>
                </div>
            ) : (
                children
            )}
        </AuthContext.Provider>
    );
}
