//paskaita30072025/src/pages/LoginPage.js

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";
import "../style.css";

function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);

    const handleLogin = async (e) => {
        e.preventDefault();
        console.log("Trying to log in with:", { email, password });

        if (!email || !password) {
            alert("Email and password are required");
            return;
        }

        try {
            const res = await fetch("http://localhost:3000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            if (!res.ok) {
                const errData = await res.json();
                throw new Error(errData.error || "Login failed");
            }

            const data = await res.json();
            console.log("✅ Logged in:", data);

            // Save to store and navigate
            login(data.token, data.user);
            navigate("/profile");
        } catch (err) {
            console.error("❌ Login error:", err.message);
            alert(err.message);
        }
    };

    return (
        <div className="page-wrapper">
            <div className="login-page">
                <h2>Login</h2>
                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="button-orange">Login</button>
                </form>
            </div>
        </div>

    );
}

export default LoginPage;
