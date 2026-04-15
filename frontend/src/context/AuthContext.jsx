import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, registerUser, logoutUser, getUserProfile } from '../api/authService';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
 const [user, setUser] = useState(null);
 const [loading, setLoading] = useState(true);

 // Restore user session on mount
 useEffect(() => {
 const restoreSession = async () => {
 try {
 const userData = await getUserProfile();
 setUser(userData);
 } catch (err) {
 // No valid session, stay logged out
 } finally {
 setLoading(false);
 }
 };
 restoreSession();
 }, []);

 const login = async (email, password) => {
 const userData = await loginUser(email, password);
 setUser(userData);
 return userData;
 };

 const register = async (name, email, password) => {
 const userData = await registerUser(name, email, password);
 setUser(userData);
 return userData;
 };

 const logout = async () => {
 await logoutUser();
 setUser(null);
 };

 return (
 <AuthContext.Provider value={{ 
 user, 
 loading,
 login, 
 register, 
 logout, 
 isAuthenticated: !!user,
 isAdmin: user?.role === 'admin'
 }}>
 {!loading && children}
 </AuthContext.Provider>
 );
};

export const useAuth = () => {
 const context = useContext(AuthContext);
 if (!context) throw new Error('useAuth must be used within AuthProvider');
 return context;
};
