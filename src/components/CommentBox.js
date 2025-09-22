// paskaita30072025/src/components/CommentBox.js

import React, { useState, useEffect } from "react";
import "../style.css";

const CommentBox = ({ postId }) => {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!postId) {
            setError("Invalid post ID");
            return;
        }

        const fetchComments = async () => {
            try {
                const response = await fetch(`http://localhost:3000/api/comments/${postId}/comments`);
                if (!response.ok) throw new Error('Failed to fetch comments');
                const data = await response.json();
                setComments(data);
            } catch (err) {
                console.error("Fetch comments error:", err);
                setError("Could not load comments");
            }
        };

        fetchComments().then(r =>{} );
    }, [postId]);

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const token = localStorage.getItem('token');
        if (!token) {
            alert("Please log in to comment");
            return;
        }

        setLoading(true);
        setError('');
        console.log(newComment);

        try {
            const response = await fetch(`http://localhost:3000/api/comments/${postId}/comments`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ text: newComment })
            });

            if (!response.ok) throw new Error('Failed to post comment');

            const addedComment = await response.json();
            setComments(prev => [...prev, addedComment]);
            setNewComment('');
        } catch (err) {
            console.error("Add comment error:", err);
            setError("Failed to add comment. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="comment-box">

            <h4 className="comment-title">Comments ({comments.length})</h4>
            {error && <p className="comment-error">{error}</p>}

            <form onSubmit={handleAddComment} className="comment-form">

                <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Write a comment..."
                    rows="3"
                    className="input comment-input"

                />
                <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary"

                >
                    {loading ? 'Posting...' : 'Post Comment'}
                </button>
            </form>

            <div className="comment-list">
                {comments.length === 0 ? (
                    <p className="comment-empty">No comments yet. Be the first!</p>
                ) : (
                    <ul>


                        {comments.map(comment => (
                            <li
                                key={comment._id || comment.createdAt}
                                className="comment-item"

                            >
                                <strong>{comment.user?.username || 'Anonymous'}:</strong> {comment.text}
                                <br />
                                <small className="comment-date">

                                    {new Date(comment.createdAt).toLocaleString()}
                                </small>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default CommentBox;