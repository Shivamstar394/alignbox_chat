require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const createSockets = require('./sockets');


const app = express();
app.use(express.json());


// routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/users', require('./routes/users.routes'));
app.use('/api/clients', require('./routes/client.routes'));
app.use('/api/billing', require('./routes/billing.routes'));


const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.FRONTEND_ORIGIN || '*' } });
createSockets(io);


mongoose.connect(process.env.MONGO_URI).then(()=>{
server.listen(process.env.PORT || 4000, ()=>console.log('Server started'));
});