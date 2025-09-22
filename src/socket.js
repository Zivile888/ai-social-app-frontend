// paskaita30072025/src/socket.js

import { io } from 'socket.io-client';

const SOCKET_SERVER_URL = 'http://localhost:3000';

const socket = io(SOCKET_SERVER_URL, {
    auth: {
        token: localStorage.getItem('token')
    },
    transports: ['websocket']
});

export default socket;