import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(undefined);

export const ThemeProvider = ({ children }) => {
 const theme = 'light';

 useEffect(() => {
 document.documentElement.classList.remove('dark');
 localStorage.setItem('theme', 'light');
 }, []);

 const toggleTheme = () => {
 // Theme is locked to light mode
 };

 return (
 <ThemeContext.Provider value={{ theme, toggleTheme }}>
 {children}
 </ThemeContext.Provider>
 );
};

export const useTheme = () => {
 const context = useContext(ThemeContext);
 if (!context) throw new Error('useTheme must be used within ThemeProvider');
 return context;
};
