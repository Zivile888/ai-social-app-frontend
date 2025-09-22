//paskaita30072025/src/pages/UserPage.js

import React, {useEffect, useState} from 'react';
import {useParams} from 'react-router-dom';
import UserCard from '../components/UserCard';
import "../style.css";

const UserPage = () => {
    const {id} = useParams();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');


    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await fetch(`http://localhost:3000/api/users/${id}`);
                if (!res.ok) throw new Error('Failed to fetch user');
                const data = await res.json();
                setUser(data);
            } catch (err) {
                setError('Could not load user');
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchUser();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;
    if (!user) return <div>This user does not exist.</div>;

    return (
        <div className="page-wrapper">
            <div style={{padding: '20px'}}>
                <UserCard user={user} showPokeButton={true} showViewProfileButton={false}/>
            </div>
        </div>

    );
};

export default UserPage;

