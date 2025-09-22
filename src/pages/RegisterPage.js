//paskaita30072025/src/pages/RegisterPage.js

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";
import "../style.css";

function RegisterPage() {
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password1, setPassword1] = useState("");
    const [password2, setPassword2] = useState("");
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password1 !== password2) {
            alert("Passwords do not match");
            return;
        }

        if (!email || !username || !password1) {
            alert("All fields are required");
            return;
        }

        if (email.length > 20 || username.length > 20 || password1.length > 20) {
            alert("Max 20 characters per field");
            return;
        }

        try {
            const response = await fetch("http://localhost:3000/api/auth/register", {

                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email,
                    username,
                    password1,
                    password2,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Registration failed");
            }

            const data = await response.json();
            console.log("Registered:", data);

            login(data.token, data.user);
            navigate("/profile");
        } catch (err) {
            console.error("Registration error:", err.message);
            alert(err.message);
        }
    };

    return (
        <div className="page-wrapper">
            <div className="container-register-page">
                <h2>Register</h2>
                <form onSubmit={handleSubmit} autoComplete="off">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password1}
                        autoComplete="new-password"
                        onChange={(e) => setPassword1(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Repeat Password"
                        value={password2}
                        autoComplete="new-password"
                        onChange={(e) => setPassword2(e.target.value)}
                    />
                    <button type="submit" className="button-orange">Register</button>
                </form>
            </div>
        </div>

    );
}

export default RegisterPage;
