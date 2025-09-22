//paskaita30072025/src/pages/ProfilePage.js

import React, {useEffect, useState} from "react";
import socket from '../socket';
import useAuthStore from "../store/useAuthStore";
import "../style.css";

function ProfilePage() {
    const {user, token} = useAuthStore();

    const [pokeHistory, setPokeHistory] = useState([]);
    const [newUsername, setNewUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    // Fetch poke history
    useEffect(() => {
        const fetchPokes = async () => {

            try {
                const res = await fetch("http://localhost:3000/api/profile/pokes", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                });
                const data = await res.json();
                setPokeHistory(data.pokeHistory || []);

            } catch (err) {
                console.error("Failed to fetch poke history:", err);
            }
        };

        fetchPokes();
    }, [token]);

    // Join socket room for receiving pokes
    useEffect(() => {
        const {user} = useAuthStore.getState();
        if (user?._id) {
            socket.emit('join', user._id);
            console.log("✅ Joined socket room:", user._id);
        }
    }, []);

    const handleUsernameChange = async () => {
        try {
            const res = await fetch("http://localhost:3000/api/profile/username", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({newUsername}),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to change username");

            setMessage("✅ Username changed successfully. Please refresh the page.");
        } catch (err) {
            setMessage(`❌ Error: ${err.message}`);
        }
    };

    const handlePasswordChange = async () => {
        try {
            const res = await fetch("http://localhost:3000/api/profile/password", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({newPassword: password}),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to change password");

            setMessage("✅ Password changed successfully.");
        } catch (err) {
            setMessage(`❌ Error: ${err.message}`);
        }
    };
    // Listen for pokes from socket
    useEffect(() => {
        socket.on('pokeReceived', (data) => {
            setPokeHistory(prev => [
                {
                    fromUser: {username: data.fromUsername || 'Someone'},
                    date: data.timestamp || new Date().toISOString()
                },
                ...prev
            ]);

            alert(`You've been poked by ${data.fromUsername || 'a user'}!`);
        });

        return () => {
            socket.off('pokeReceived');
        };
    }, []);

    return (
        <div className="page-wrapper">

            <h2 className="section-title">My Profile</h2>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Username:</strong> {user?.username}</p>

            <br/>
            <div className="profile-forms">
                <div className="form-section">
                    <h3>Change Username</h3>
                    <input
                        type="text"
                        placeholder="New username"
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                    />
                    <button onClick={handleUsernameChange} className="button-navy">Change Username</button>
                </div>

                <div className="form-section">
                    <h3>Change Password</h3>
                    <input
                        type="password"
                        placeholder="New password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button onClick={handlePasswordChange} className="button-navy">Change Password</button>
                </div>
            </div>
            {message && <p>{message}</p>}

            <br/>
            <div className="form-section">
                <h3>Who Poked You 🫵</h3>
                {pokeHistory.length === 0 ? (
                    <p>No one has poked you yet 👀</p>
                ) : (
                    <ul className="poke-list">
                        {pokeHistory.map((poke, idx) => (
                            <li key={idx}>
                                {poke.fromUser?.username || "Unknown user"} - {poke.timestamp ? new Date(poke.timestamp).toLocaleString() : 'Unknown time'}

                            </li>
                        ))}
                    </ul>
                )}
            </div>

        </div>

    );
}

export default ProfilePage;

