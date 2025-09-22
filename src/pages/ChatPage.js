//paskaita30072025/src/pages/ChatPage.js

import React, { useEffect, useRef, useState } from "react";
import socket from "../socket";
import useAuthStore from "../store/useAuthStore";
import "../style.css";

export default function ChatPage() {
    const { user } = useAuthStore();
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    const [users, setUsers] = useState([]);
    const messagesEndRef = useRef(null);

    // Listen for chat history and incoming messages
    useEffect(() => {
        if (user?._id) {
            socket.emit("joinChat", { userId: user._id, username: user.username });
        }
        socket.on("chatHistory", (history) => {
            setMessages(history);
        });

        socket.on("chatMessage", (msg) => {
            setMessages((prev) => [...prev, msg]);
        });
        socket.on("userList", (userList) => {
            setUsers(userList)
        });

        return () => {
            socket.off("chatHistory");
            socket.off("chatMessage");
            socket.off("userList");
        };
    }, [user]);

    // Auto scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = () => {
        if (!text.trim()) return;
        socket.emit("chatMessage", {
            text,
            username: user?.username || "Anonymous"
        });
        setText("");
    };

    return (
        <div className="page-wrapper">
            <div className="chat-wrapper">
                <div className="chat-section">
                    <h2 className="chat-title">💬 Live Chat</h2>
                    <div className="chat-box">
                        {messages.map((msg) => (
                            <div key={msg.id} className="chat-message">
                                <strong>{msg.username}</strong>: {msg.text}
                                <div className="chat-timestamp">
                                    {new Date(msg.timestamp).toLocaleTimeString()}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>
                    <div className="chat-input-area">
                        <input
                            type="text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                            placeholder="Type your message..."
                            className="chat-input"
                        />
                        <button onClick={sendMessage} className="chat-send-button">
                            Send
                        </button>
                    </div>
                </div>

                <div className="chat-sidebar">
                    <h3>🟢 Online Users</h3>
                    {users.map((u) => (
                        <div key={u.userId} className="chat-user">
                            {u.username}
                        </div>
                    ))}
                </div>
            </div>
        </div>

    );
}