//paskaita30072025/src/pages/IndexPage.js

import React, {useEffect, useState} from "react";
import PostCard from "../components/PostCard";
import UserCard from '../components/UserCard';
import "../style.css";

function IndexPage() {
    const [posts, setPosts] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const [postsRes, usersRes] = await Promise.all([
                    fetch("http://localhost:3000/api/posts"),
                    fetch("http://localhost:3000/api/users"),
                ]);

                if (!postsRes.ok || !usersRes.ok) {
                    throw new Error("Failed to load posts or users");
                }

                const postsData = await postsRes.json();
                const usersData = await usersRes.json();

                console.log("✅ Posts fetched:", postsData);
                console.log("✅ Users fetched:", usersData);

                setPosts(postsData);
                setUsers(usersData);
                setLoading(false);
            } catch (err) {
                console.error("❌ IndexPage fetch error:", err.message);
                setError("Error loading data");
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="page-wrapper">
            <div className="index-page">
                <h2>All Users</h2>
                {users.length === 0 ? (
                    <p>No users found.</p>
                ) : (
                    <div className="user-list-horizontal">
                        {users.map((user) => (
                            <UserCard key={user._id} user={user}/>
                        ))}
                    </div>
                )}

                <h2>All Posts</h2>
                <div className="post-list">
                    {posts.length === 0 ? (
                        <p>No posts yet.</p>
                    ) : (
                        <ul className="user-list-horizontal">
                            {posts.map((post) => (
                                <div key={post._id} style={{marginBottom: '32px'}}>
                                    <PostCard post={post} showComments={true}/>
                                </div>
                            ))}
                        </ul>

                    )}
                </div>
            </div>
        </div>

    );
}

export default IndexPage;
