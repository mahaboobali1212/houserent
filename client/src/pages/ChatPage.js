import React, { useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { AuthContext } from '../context/AuthContext';
import { messageService } from '../services';

export default function ChatPage() {
  const { user } = useContext(AuthContext);
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [withUserId, setWithUserId] = useState('');

  useEffect(() => {
    const newSocket = io(process.env.REACT_APP_API_URL || 'http://localhost:5000', {
      auth: { token: localStorage.getItem('token') },
    });

    newSocket.on('connect', () => console.log('Socket connected'));
    newSocket.on('message', (msg) => setMessages((prev) => [...prev, msg]));
    newSocket.on('disconnect', () => console.log('Socket disconnected'));

    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  useEffect(() => {
    if (!withUserId) return;
    const fetchMessages = async () => {
      try {
        const { data } = await messageService.getMessages({ withUserId });
        setMessages(data);
      } catch (err) {
        console.error('Failed to fetch messages', err);
      }
    };
    fetchMessages();
  }, [withUserId]);

  const handleSend = () => {
    if (!input.trim() || !withUserId) return;
    socket?.emit('send_message', { to: withUserId, content: input });
    setInput('');
  };

  return (
    <div className="card">
      <div className="card-header">
        <h4>Chat</h4>
        <input
          type="text"
          className="form-control"
          placeholder="Enter user ID to chat with"
          value={withUserId}
          onChange={(e) => setWithUserId(e.target.value)}
        />
      </div>
      <div className="card-body" style={{ height: '400px', overflowY: 'auto' }}>
        {messages.map((msg, i) => (
          <div key={i} className={`mb-2 p-2 rounded ${msg.from === user?.id ? 'bg-primary text-white' : 'bg-light'}`}>
            <small>{msg.content}</small>
          </div>
        ))}
      </div>
      <div className="card-footer d-flex gap-2">
        <input
          type="text"
          className="form-control"
          placeholder="Type message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button className="btn btn-primary" onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
}
