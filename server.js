const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// In-memory storage for now (we'll add database later)
let servers = [];

// API Routes
app.get('/api/servers', (req, res) => {
  res.json(servers);
});

app.post('/api/servers', (req, res) => {
  const { name, ip, description, gameMode } = req.body;
  
  const newServer = {
    id: Date.now(),
    name,
    ip,
    description,
    gameMode,
    votes: 0,
    createdAt: new Date()
  };
  
  servers.push(newServer);
  res.json(newServer);
});

app.post('/api/servers/:id/vote', (req, res) => {
  const server = servers.find(s => s.id === parseInt(req.params.id));
  if (server) {
    server.votes += 1;
    res.json(server);
  } else {
    res.status(404).json({ error: 'Server not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});