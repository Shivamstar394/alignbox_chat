import React, { useState, useEffect, useContext, useRef } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { initSocket, getSocket } from '../services/socket';

const Chat = ({ roomId }) => {
  const { user } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    if (!user || !roomId) return;

    socketRef.current = initSocket(user.tenantId);

    socketRef.current.emit('joinRoom', roomId);

    socketRef.current.on('message', (msg) => {
      if (msg.toRoom === roomId) {
        setMessages((prev) => [...prev, msg]);
      }
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, [user, roomId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const msgPayload = {
      from: user.id,
      to: roomId,
      text: input.trim(),
    };
    socketRef.current.emit('message', msgPayload);
    setInput('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="chat-container flex flex-col h-full">
      <div className="messages flex-grow overflow-auto p-4">
        {messages.map((msg) => (
          <div
            key={msg._id}
            className={`message mb-2 p-2 rounded ${
              msg.from === user.id ? 'bg-blue-200 self-end' : 'bg-gray-200 self-start'
            }`}
          >
            <div>{msg.text}</div>
            <div className="text-xs text-gray-600">{new Date(msg.createdAt).toLocaleTimeString()}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="input-area p-2 border-t border-gray-300 flex">
        <input
          type="text"
          className="flex-grow border rounded p-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
        />
        <button
          className="ml-2 bg-blue-500 text-white px-4 py-2 rounded"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
