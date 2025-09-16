import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Message, Parent, Teacher } from '../types';

interface LiveChatProps {
    viewMode: 'admin' | 'parent';
    messages: Message[];
    setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
    currentParent?: Parent | null;
    teachers: Teacher[];
    parents?: Parent[];
}

const LiveChat: React.FC<LiveChatProps> = ({ viewMode, messages, setMessages, currentParent, teachers, parents }) => {
    // Admin mode state: which teacher is chatting
    const [activeTeacherId, setActiveTeacherId] = useState<string>('');
    
    // For both modes: who is the selected contact in the list
    const [selectedContactId, setSelectedContactId] = useState<string | null>(null);
    const [newMessage, setNewMessage] = useState('');
    
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(scrollToBottom, [messages, selectedContactId]);

    const currentUser = useMemo(() => {
        if (viewMode === 'parent') return currentParent;
        if (viewMode === 'admin' && activeTeacherId) return teachers.find(t => t.id === activeTeacherId);
        return null;
    }, [viewMode, currentParent, activeTeacherId, teachers]);

    const contacts = useMemo(() => {
        if (viewMode === 'parent') return teachers; // teachers are contacts for parents
        if (viewMode === 'admin') return parents || []; // parents are contacts for teachers
        return [];
    }, [viewMode, teachers, parents]);

    const selectedContact = useMemo(() => {
        const contactList = viewMode === 'parent' ? teachers : parents;
        return contactList?.find(c => c.id === selectedContactId);
    }, [selectedContactId, viewMode, teachers, parents]);

    const conversation = useMemo(() => {
        if (!currentUser || !selectedContactId) return [];
        return messages
            .filter(msg => 
                (msg.senderId === currentUser.id && msg.receiverId === selectedContactId) ||
                (msg.senderId === selectedContactId && msg.receiverId === currentUser.id)
            )
            .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    }, [messages, currentUser, selectedContactId]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !currentUser || !selectedContactId) return;

        const message: Message = {
            id: `msg-${Date.now()}`,
            senderId: currentUser.id,
            receiverId: selectedContactId,
            text: newMessage.trim(),
            timestamp: new Date().toISOString(),
        };

        setMessages(prev => [...prev, message]);
        setNewMessage('');
    };

    const handleSelectContact = (contactId: string) => {
        setSelectedContactId(contactId);
        setNewMessage(''); // Clear message input on new contact selection
    };

    return (
        <div className="flex flex-col h-full bg-white dark:bg-slate-800 rounded-lg shadow-lg">
            {viewMode === 'admin' && (
                <div className="p-4 border-b dark:border-slate-700">
                    <label htmlFor="teacher-select" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Chatting as Teacher:</label>
                    <select
                        id="teacher-select"
                        value={activeTeacherId}
                        onChange={e => {
                            setActiveTeacherId(e.target.value);
                            setSelectedContactId(null); // Reset contact on teacher change
                        }}
                        className="w-full p-2 border rounded-md bg-slate-50 dark:bg-slate-700 dark:border-slate-600 focus:ring-indigo-500 focus:border-indigo-500"
                    >
                        <option value="">-- Select a Teacher --</option>
                        {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                </div>
            )}
            <div className="flex flex-grow overflow-hidden">
                {/* Contact List */}
                <div className="w-1/3 border-r dark:border-slate-700 overflow-y-auto">
                    <h3 className="p-4 text-lg font-semibold border-b dark:border-slate-700">Contacts</h3>
                    <ul>
                        {(!currentUser && viewMode === 'admin') ? (
                           <li className="p-4 text-slate-500">Please select a teacher to see contacts.</li>
                        ) : contacts.map(contact => (
                            <li key={contact.id}>
                                <button
                                    onClick={() => handleSelectContact(contact.id)}
                                    className={`w-full text-left p-4 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors ${selectedContactId === contact.id ? 'bg-indigo-100 dark:bg-indigo-900/50' : ''}`}
                                >
                                    {contact.name}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                {/* Chat Window */}
                <div className="w-2/3 flex flex-col">
                    {selectedContactId && currentUser ? (
                        <>
                            <div className="p-4 border-b dark:border-slate-700">
                                <h3 className="font-semibold text-lg">Chat with {selectedContact?.name}</h3>
                            </div>
                            <div className="flex-grow p-4 overflow-y-auto space-y-4">
                                {conversation.map(msg => (
                                    <div key={msg.id} className={`flex ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${msg.senderId === currentUser.id ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>
                                            <p>{msg.text}</p>
                                            <p className={`text-xs mt-1 ${msg.senderId === currentUser.id ? 'text-indigo-200' : 'text-slate-500 dark:text-slate-400'}`}>
                                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>
                            <div className="p-4 border-t dark:border-slate-700">
                                <form onSubmit={handleSendMessage} className="flex space-x-2">
                                    <input
                                        type="text"
                                        value={newMessage}
                                        onChange={e => setNewMessage(e.target.value)}
                                        placeholder="Type your message..."
                                        className="flex-grow p-2 border rounded-md bg-white dark:bg-slate-600 dark:border-slate-500 focus:ring-indigo-500 focus:border-indigo-500"
                                        autoComplete="off"
                                    />
                                    <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Send</button>
                                </form>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center justify-center h-full text-slate-500">
                            <p>Select a contact to start messaging.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LiveChat;