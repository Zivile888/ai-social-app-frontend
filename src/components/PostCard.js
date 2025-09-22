// components/PostCard.js

import React from "react";
import "../style.css";

import CommentBox from "./CommentBox";

function PostCard({ post, showComments = false }) {
    return (
        <div className="post-card">
            <h3>{post.topic}</h3>
            <p className="post-mood">
                <strong>Mood:</strong> {post.mood}
            </p>
            {post.imageUrl && (
                <img
                    src={post.imageUrl}
                    alt="Post visual"
                />
            )}
            <p>{post.content}</p>
            <p><em>By {post.owner?.username || "Unknown"}</em></p>

            {/* Conditionally render CommentBox */}
            {showComments && <CommentBox postId={post._id} />}
        </div>
    );
}

export default PostCard;