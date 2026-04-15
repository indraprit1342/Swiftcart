import React, { useState, useEffect } from 'react';

// Simulated Socket implementation for frontend-only demo
class MockSocket {
 callbacks = {};

 on(event, cb) {
 if (!this.callbacks[event]) this.callbacks[event] = [];
 this.callbacks[event].push(cb);
 }

 emit(event, data) {
 // Simulate server response
 if (event === 'send_message') {
 const response = {
 id: Math.random().toString(),
 senderId: 'admin',
 receiverId: data.senderId,
 text: `Thanks for your message: "${data.text}". An agent will be with you shortly.`,
 timestamp: Date.now(),
 isAdmin: true
 };
 
 setTimeout(() => {
 this.callbacks['receive_message']?.forEach(cb => cb(response));
 }, 1000);
 }
 }
}

export const socket = new MockSocket();

export const useChat = (userId) => {
 const [messages, setMessages] = useState(() => {
 const saved = localStorage.getItem(`chat_${userId}`);
 return saved ? JSON.parse(saved) : [];
 });

 useEffect(() => {
 const handleMessage = (msg) => {
 setMessages(prev => [...prev, msg]);
 };

 socket.on('receive_message', handleMessage);
 return () => {
 // Cleanup
 };
 }, []);

 useEffect(() => {
 localStorage.setItem(`chat_${userId}`, JSON.stringify(messages));
 }, [messages, userId]);

 const sendMessage = (text) => {
 const newMsg = {
 id: Math.random().toString(),
 senderId: userId,
 receiverId: 'admin',
 text,
 timestamp: Date.now(),
 isAdmin: false
 };
 setMessages(prev => [...prev, newMsg]);
 socket.emit('send_message', newMsg);
 };

 return { messages, sendMessage };
};
