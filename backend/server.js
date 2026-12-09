
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');

// Import routes
const flightRoutes = require('./routes/flightRoutes');
const destinationRoutes = require('./routes/destinationRoutes');
const offerRoutes = require('./routes/offerRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// Allowed frontend origins
const allowedOrigins = [
    'http://localhost:5173',
    process.env.CLIENT_URL
].filter(Boolean);

// Middleware
app.use(cors({
    origin: allowedOrigins
}));

app.use(express.json());

// Main route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'KTM Flight Deals API is running!',
        database: 'MongoDB Atlas'
    });
});

// API routes
app.use('/api/flights', flightRoutes);
app.use('/api/destinations', destinationRoutes);
app.use('/api/offers', offerRoutes);
app.use('/api/admin', adminRoutes);

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
