import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { MessageSquare, Send, X, Minimize2, Maximize2 } from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import { Button } from '../ui/Button';

export function ChatWidget() {
    const { isOpen, setIsOpen, messages, isTyping, sendMessage, userData } = useChat();
    const [inputValue, setInputValue] = useState('');
    const [isMinimized, setIsMinimized] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = (e) => {
        e.preventDefault();
        if (inputValue.trim() && !isTyping) {
            sendMessage(inputValue.trim());
            setInputValue('');
        }
    };

    if (!isOpen && !userData) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-2xl hover:bg-primary-500 transition-all duration-300 z-[100] group"
            >
                <MessageSquare className="group-hover:scale-110 transition-transform" />
            </button>
        );
    }

    if (!isOpen) return null;

    return (
        <div
            className={`fixed bottom-6 right-6 w-[90vw] md:w-[400px] flex flex-col z-[100] transition-all duration-500 ease-in-out ${isMinimized ? 'h-[60px]' : 'h-[600px] max-h-[80vh]'
                }`}
        >
            {/* Header */}
            <div className="bg-black/80 backdrop-blur-xl border border-white/10 border-b-0 rounded-t-2xl p-4 flex justify-between items-center shadow-2xl">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-primary-600/20 flex items-center justify-center border border-primary-500/30">
                            <img src="/images/logo.png" alt="Nexora AI" className="w-6 h-6 object-contain" />
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success rounded-full border-2 border-black animate-pulse" />
                    </div>
                    <div>
                        <h3 className="text-white font-display font-bold text-sm leading-tight">Nexora AI Assistant</h3>
                        <p className="text-success text-[10px] uppercase tracking-widest font-bold">Online Now</p>
                    </div>
                </div>
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => setIsMinimized(!isMinimized)}
                        className="p-2 text-white/50 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                    >
                        {isMinimized ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
                    </button>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="p-2 text-white/50 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>
            </div>

            {/* Chat Body */}
            {!isMinimized && (
                <>
                    <div className="flex-1 bg-black/60 backdrop-blur-2xl border-x border-white/10 overflow-y-auto p-4 flex flex-col gap-4 scrollbar-thin scrollbar-thumb-white/10">
                        {messages.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-full text-center p-6">
                                <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center mb-4 border border-white/10">
                                    <MessageSquare className="text-primary-500" size={32} />
                                </div>
                                <h4 className="text-white font-bold mb-2">Welcome to Nexora AI</h4>
                                <p className="text-white/40 text-sm">Our enterprise intelligence is ready to assist you. Ask us anything about our models or integrations.</p>
                            </div>
                        )}

                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
                            >
                                <div
                                    className={`max-w-[85%] p-4 rounded-2xl text-sm ${msg.sender === 'user'
                                        ? 'bg-primary-600 text-white rounded-tr-none shadow-lg shadow-primary-600/20'
                                        : 'bg-white/5 text-white/90 border border-white/10 rounded-tl-none backdrop-blur-md'
                                        }`}
                                    style={{ whiteSpace: 'pre-wrap' }}
                                >
                                    <div className="prose prose-invert prose-p:leading-relaxed prose-pre:bg-black/50 prose-pre:border prose-pre:border-white/10 max-w-none">
                                        <ReactMarkdown>
                                            {msg.text}
                                        </ReactMarkdown>
                                    </div>
                                    <span className={`text-[10px] mt-2 block opacity-40 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="flex justify-start animate-pulse">
                                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none flex gap-1 items-center">
                                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce" />
                                    <span className="ml-2 text-xs text-white/40 font-medium italic">Nexora AI is thinking...</span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <form
                        onSubmit={handleSend}
                        className="bg-black/80 backdrop-blur-xl border border-white/10 p-4 rounded-b-2xl shadow-2xl flex gap-2"
                    >
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Query our intelligence..."
                            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors"
                        />
                        <button
                            type="submit"
                            disabled={!inputValue.trim() || isTyping}
                            className="w-10 h-10 rounded-xl bg-primary-600 text-white flex items-center justify-center hover:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary-600/20"
                        >
                            <Send size={18} />
                        </button>
                    </form>
                </>
            )}
        </div>
    );
}
