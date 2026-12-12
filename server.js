// Import required packages
const express = require('express');
require('dotenv').config();

// Create Express application
const app = express();

// Set the port
const PORT = process.env.PORT || 3000;

// Middleware: Parse incoming JSON
app.use(express.json());

// Custom middleware: Log requests
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Serve static HTML files
app.use(express.static('public'));

// GET /
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// POST /user
app.post('/user', (req, res) => {
    const { name, pame, email } = req.body;

    // Accept either name or the assignment's possible typo, pame
    const userName = name || pame;

    // Validate required information
    if (!userName || !email) {
        return res.status(400).json({
            error: 'Name and email are required'
        });
    }

    res.json({
        message: `Hello, ${userName}!`,
        email: email
    });
});

// GET /user/:id
app.get('/user/:id', (req, res) => {
    const id = req.params.id;

    res.send(`User ${id} profile`);
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

// General error handler
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        error: 'Internal server error'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});