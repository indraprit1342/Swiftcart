import React, { useState } from 'react';
import { Search, Send, MoreVertical, Phone, Video, Info } from 'lucide-react';

const AdminMessages = () => {
 const [activeChat, setActiveChat] = useState(0);

 const chats = [
 { id: 0, name: 'John Doe', lastMsg: 'I have a question about my order...', time: '2m ago', avatar: 'https://picsum.photos/seed/john/100/100', online: true },
 { id: 1, name: 'Sarah Smith', lastMsg: 'Thank you for the quick response!', time: '1h ago', avatar: 'https://picsum.photos/seed/sarah/100/100', online: false },
 { id: 2, name: 'Mike Johnson', lastMsg: 'Is the wireless speaker in stock?', time: '3h ago', avatar: 'https://picsum.photos/seed/mike/100/100', online: true },
 { id: 3, name: 'Emma Wilson', lastMsg: 'Can I change my shipping address?', time: '5h ago', avatar: 'https://picsum.photos/seed/emma/100/100', online: false },
 ];

 const messages = [
 { id: 1, text: 'Hi, I have a question about my order #ORD-7721', sender: 'user', time: '10:30 AM' },
 { id: 2, text: 'Hello John! I would be happy to help you with that. What specifically would you like to know?', sender: 'admin', time: '10:32 AM' },
 { id: 3, text: 'I wanted to know if it has been shipped yet?', sender: 'user', time: '10:33 AM' },
 { id: 4, text: 'Let me check that for you. One moment please...', sender: 'admin', time: '10:34 AM' },
 ];

 return (
 <div className="h-[calc(100vh-12rem)] flex gap-8">
 {/* Chat List */}
 <div className="w-80 flex flex-col gap-6">
 <div className="relative">
 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
 <input type="text" placeholder="Search chats..." className="input-field pl-10 text-sm" />
 </div>
 
 <div className="card flex-grow overflow-y-auto">
 <div className="p-4 border-b border-slate-100 ">
 <h3 className="font-bold ">Messages</h3>
 </div>
 <div className="divide-y divide-slate-100 ">
 {chats.map((chat) => (
 <button 
 key={chat.id}
 onClick={() => setActiveChat(chat.id)}
 className={`w-full p-4 flex items-center space-x-4 transition-colors ${activeChat === chat.id ? 'bg-primary/5 border-l-4 border-primary' : 'hover:bg-slate-50 '}`}
 >
 <div className="relative">
 <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
 {chat.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>}
 </div>
 <div className="flex-grow text-left">
 <div className="flex justify-between items-center mb-1">
 <h4 className="text-sm font-bold ">{chat.name}</h4>
 <span className="text-[10px] text-secondary">{chat.time}</span>
 </div>
 <p className="text-xs text-secondary line-clamp-1">{chat.lastMsg}</p>
 </div>
 </button>
 ))}
 </div>
 </div>
 </div>

 {/* Chat Window */}
 <div className="flex-grow card flex flex-col overflow-hidden">
 {/* Chat Header */}
 <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50 ">
 <div className="flex items-center space-x-3">
 <img src={chats[activeChat].avatar} alt={chats[activeChat].name} className="w-10 h-10 rounded-full object-cover" />
 <div>
 <h4 className="font-bold text-sm ">{chats[activeChat].name}</h4>
 <p className="text-[10px] text-secondary font-bold uppercase tracking-wider">
 {chats[activeChat].online ? <span className="text-green-500">Online</span> : 'Offline'}
 </p>
 </div>
 </div>
 <div className="flex items-center space-x-2">
 <button className="p-2 text-secondary hover:bg-slate-100 rounded-lg transition-colors"><Phone size={18} /></button>
 <button className="p-2 text-secondary hover:bg-slate-100 rounded-lg transition-colors"><Video size={18} /></button>
 <button className="p-2 text-secondary hover:bg-slate-100 rounded-lg transition-colors"><Info size={18} /></button>
 </div>
 </div>

 {/* Chat Body */}
 <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50/30 ">
 {messages.map((msg) => (
 <div key={msg.id} className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
 <div className={`max-w-[70%] p-4 rounded-2xl text-sm ${
 msg.sender === 'admin' 
 ? 'bg-primary text-white rounded-tr-none shadow-md' 
 : 'bg-white text-slate-900 rounded-tl-none shadow-sm'
 }`}>
 <p>{msg.text}</p>
 <p className={`text-[10px] mt-2 ${msg.sender === 'admin' ? 'text-slate-300' : 'text-secondary'}`}>
 {msg.time}
 </p>
 </div>
 </div>
 ))}
 </div>

 {/* Chat Footer */}
 <div className="p-4 border-t border-slate-100 bg-white ">
 <div className="flex space-x-4">
 <input type="text" placeholder="Type your response..." className="input-field flex-grow" />
 <button className="btn-primary p-3 rounded-xl">
 <Send size={20} />
 </button>
 </div>
 </div>
 </div>
 </div>
 );
};

export default AdminMessages;
