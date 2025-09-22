//paskaita30072025/src/pages/PostPage.js

import { useParams } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import CommentBox from '../components/CommentBox';
import "../style.css";

const PostPage = () => {
    const [post, setPost] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        if (!id) return;
        const fetchPost = async () => {
            try {
                const res = await fetch(`/api/posts/${id}`);
                if (!res.ok) throw new Error(`Failed to fetch post: ${res.status}`);
                const data = await res.json();
                setPost(data);
            } catch (err) {
                console.error("Failed to fetch post:", err);
            }
        };
        fetchPost();
    }, [id]);

    if (!post) return <div>Loading...</div>;

    return (
        <div className="page-wrapper">
            <div style={{ padding: '20px' }}>
                <PostCard post={post} />
                <CommentBox postId={post._id} />
            </div>
        </div>

    );
};

export default PostPage;