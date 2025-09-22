// src/components/UserCard.js

import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import socket from '../socket';
import useAuthStore from "../store/useAuthStore";
import "../style.css";

function UserCard({user: userData, showPokeButton = false, showViewProfileButton = true}) {
    const [poking, setPoking] = useState(false);
    const {user: currentUser} = useAuthStore();
    const navigate = useNavigate();

    const isOwnProfile = currentUser?._id === userData?._id;

    const handleViewProfile = () => {
        navigate(`/users/${userData._id}`);
    };

    const handlePoke = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please log in to poke users');
            return;
        }

        setPoking(true);
        try {
            const response = await fetch('http://localhost:3000/api/profile/pokes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({targetUserId: userData._id})
            });

            if (!response.ok) throw new Error('Failed to poke user');


            const payload = JSON.parse(atob(token.split('.')[1]));

            socket.emit('poke', {
                fromUserId: payload.userId,
                toUserId: userData._id
            });

            alert('User poked successfully!');
        } catch (err) {
            alert('Failed to poke user');
        } finally {
            setPoking(false);
        }
    };

    return (
        <div className="user-card">
            <strong>👤 {userData.username}</strong>
            <p>{userData.email}</p>

            {!isOwnProfile && userData?._id && (
                <>
                    {showPokeButton && (
                        <button className="button-orange"
                            onClick={handlePoke}
                            disabled={poking}
                        >
                            {poking ? "Poking..." : "Poke User"}
                        </button>

                    )}
                    {showViewProfileButton && (
                        <button className="button-orange"
                            onClick={handleViewProfile}
                        >
                            View Profile
                        </button>
                    )}
                </>
            )}
        </div>
    );
}

export default UserCard;

