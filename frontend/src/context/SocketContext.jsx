import React, { createContext, useContext, useEffect, useRef } from "react";
import { io } from "socket.io-client";

// Create the context
export const SocketContext = createContext();

// Custom hook for easy access
export const useSocket = () => useContext(SocketContext);

function SocketProvider({ children }) {
    const socketRef = useRef(null);

    // Connect to the server when the component mounts
    useEffect(() => {
        // Replace with your backend URL
        const socket = io(import.meta.env.VITE_BASE_URL, {
            transports: ["websocket"],
            autoConnect: true,
        });

        socketRef.current = socket;

        socket.on("connect", () => {
            console.log("Socket connected:", socket.id);
        });

        socket.on("disconnect", () => {
            console.log("Socket disconnected");
        });

        // Cleanup on unmount
        return () => {
            console.log("Socket disconnected");
            socket.disconnect();
        };
    }, []);

    // Function to send a message to the server
    const sendMessage = (eventName, data) => {
        if (socketRef.current) {
            console.log("Sending message:", eventName, data);
            socketRef.current.emit(eventName, data);
        }
    };

    // Function to receive messages from the server
    const receiveMessage = (eventName, callback) => {
        if (socketRef.current) {
            socketRef.current.on(eventName, callback);
        }
    };

    const value = {
        socket: socketRef.current,
        sendMessage,
        receiveMessage,
    };

    return (
        <SocketContext.Provider value={value}>
            {children}
        </SocketContext.Provider>
    );
}

export default SocketProvider;