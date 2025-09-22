//src/pages/CreatePostPage.js

import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import useAuthStore from "../store/useAuthStore";
import "../style.css";

function CreatePostPage() {
    const {token} = useAuthStore();
    const navigate = useNavigate();

    const [imageUrl, setImageUrl] = useState("");
    const [topic, setTopic] = useState("");
    const [mood, setMood] = useState("inspirational");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!imageUrl || !topic || !mood) {
            setMessage("❌ Please fill all fields.");
            return;
        }

        try {
            const res = await fetch("http://localhost:3000/api/posts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    imageUrl,
                    topic,
                    mood,
                }),
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || "Failed to create post.");

            setMessage("✅ Post created!");
            setTimeout(() => navigate("/"), 1000); // Redirect after short delay
        } catch (err) {
            console.error("❌ Create post error:", err.message);
            setMessage(`❌ Error: ${err.message}`);
        }
    };

    return (
        <div className="page-wrapper">
            <div className="container">
                <h2>Create New Post</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Image URL"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                    />
                    <select value={mood} onChange={(e) => setMood(e.target.value)}>
                        <option value="inspirational">Inspirational</option>
                        <option value="funny">Funny</option>
                        <option value="sad">Sad</option>
                        <option value="angry">Angry</option>
                        <option value="romantic">Romantic</option>
                    </select>
                    <button type="submit" className="button-orange">Generate & Post</button>
                </form>

                {message && <p>{message}</p>}
            </div>
        </div>

    );
}

export default CreatePostPage;
