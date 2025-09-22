// src/components/Navbar.js

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";
import "../style.css";

function Navbar() {
    const { token, user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        console.log("Logging out...");
        logout();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="nav-logo">AI Social</Link>

            <div className="nav-links">
                {!token ? (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                ) : (
                    <>
                        <Link to="/profile">Profile</Link>
                        <Link to="/create">Create Post</Link>
                        <Link to="/chat">Chat</Link>
                        <button className="nav-links-button" onClick={handleLogout}>Logout</button>
                        {user && <span className="nav-user">👤 {user.username}</span>}
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
