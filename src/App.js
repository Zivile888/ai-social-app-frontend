//paskaita30072025/src/App.js

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import IndexPage from "./pages/IndexPage";
import PostPage from "./pages/PostPage";
import UserPage from "./pages/UserPage";
import ProfilePage from "./pages/ProfilePage";
import CreatePostPage from "./pages/CreatePostPage";
import ChatPage from "./pages/ChatPage";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import "./style.css";

function App() {
    console.log("Rendering App");

    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<IndexPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/post/:id" element={<PostPage />} />
                <Route path="/users/:id" element={<UserPage />} />

                <Route path="/profile" element={
                    <ProtectedRoute>
                            <ProfilePage />
                    </ProtectedRoute>
                    }
                />
                <Route path="/create" element={
                        <ProtectedRoute>
                            <CreatePostPage />
                        </ProtectedRoute>
                    }
                />
                <Route path="/chat" element={
                        <ProtectedRoute>
                            <ChatPage />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;






