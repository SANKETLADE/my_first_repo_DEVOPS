const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Health check / Root route
app.get('/', (req, res) => {
  res.json({ status: 'OK', app: 'StudentHub API', message: 'Running live on AWS EC2 via Docker & Nginx' });
});

// Routes
app.use('/api/students', require('./routes/students'));
app.use('/api/dashboard', require('./routes/dashboard'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
