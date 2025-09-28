// server.js
require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const pool = require('./db');

const app = express();
const server = http.createServer(app);
const { Server } = require('socket.io');

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET","POST"]
  }
});

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Get message history (last 100)
app.get('/api/messages', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM messages ORDER BY created_at ASC LIMIT 100');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

// Save message (fallback REST)
app.post('/api/messages', async (req, res) => {
  const { sender_name = 'Anonymous', is_anonymous = 1, content } = req.body;
  if (!content || content.trim() === '') return res.status(400).json({ error: 'Empty content' });
  try {
    const [result] = await pool.query(
      'INSERT INTO messages (sender_name, is_anonymous, content) VALUES (?, ?, ?)',
      [sender_name, is_anonymous ? 1 : 0, content]
    );
    const [rows] = await pool.query('SELECT * FROM messages WHERE id = ?', [result.insertId]);
    const message = rows[0];
    // broadcast
    io.emit('message', message);
    res.json(message);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

io.on('connection', (socket) => {
  console.log('client connected', socket.id);

  socket.on('sendMessage', async (payload) => {
    // payload: { sender_name, is_anonymous, content }
    try {
      const { sender_name = 'Anonymous', is_anonymous = 1, content } = payload;
      if (!content || content.trim() === '') return;
      const [result] = await pool.query(
        'INSERT INTO messages (sender_name, is_anonymous, content) VALUES (?, ?, ?)',
        [sender_name, is_anonymous ? 1 : 0, content]
      );
      const [rows] = await pool.query('SELECT * FROM messages WHERE id = ?', [result.insertId]);
      const message = rows[0];
      io.emit('message', message);
    } catch (err) {
      console.error('sendMessage error', err);
      socket.emit('error', 'Could not save message');
    }
  });

  socket.on('disconnect', () => {
    console.log('client disconnected', socket.id);
  });
});

// Start
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
