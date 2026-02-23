import React, { createContext, useContext, useState, useCallback } from 'react';
import { sendMessageToWebhook } from '../services/api';

const ChatContext = createContext();

export function ChatProvider({ children }) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [userData, setUserData] = useState(null); // { nombre_completo, email, telefono }

    const addMessage = useCallback((text, sender) => {
        setMessages(prev => [...prev, { text, sender, timestamp: new Date() }]);
    }, []);

    const startConversation = useCallback(async (initialData) => {
        setUserData({
            nombre_completo: initialData.nombre_completo,
            email: initialData.email,
            telefono: initialData.telefono
        });

        // Add user's first message to the chat
        addMessage(initialData.mensaje, 'user');

        setIsTyping(true);
        setIsOpen(true); // Open chatbot automatically

        try {
            const response = await sendMessageToWebhook(initialData);
            if (response && response.respuesta) {
                addMessage(response.respuesta, 'ai');
            }
        } catch (error) {
            console.error("Error starting conversation:", error);
            addMessage("Lo siento, tuve un problema al procesar tu mensaje. ¿Podrías intentar de nuevo?", 'ai');
        } finally {
            setIsTyping(false);
        }
    }, [addMessage]);

    const sendMessage = useCallback(async (text) => {
        if (!userData) return;

        addMessage(text, 'user');
        setIsTyping(true);

        const data = {
            ...userData,
            mensaje: text,
            acepta_privacidad: true
        };

        try {
            const response = await sendMessageToWebhook(data);
            if (response && response.respuesta) {
                addMessage(response.respuesta, 'ai');
            }
        } catch (error) {
            console.error("Error sending message:", error);
            addMessage("Hubo un error de conexión. Por favor, intenta de nuevo.", 'ai');
        } finally {
            setIsTyping(false);
        }
    }, [userData, addMessage]);

    return (
        <ChatContext.Provider value={{
            isOpen,
            setIsOpen,
            messages,
            isTyping,
            userData,
            startConversation,
            sendMessage
        }}>
            {children}
        </ChatContext.Provider>
    );
}

export const useChat = () => {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChat must be used within a ChatProvider');
    }
    return context;
};
