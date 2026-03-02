require('dotenv').config();
const validateEnv = require('./config/envValidator');
validateEnv(); // Verify config before starting server

const mongoose = require('mongoose');
const app = require('./app');

// ERROR HANDLING: Handle Uncaught Exceptions
process.on('uncaughtException', err => {
    console.log('UNCAUGHT EXCEPTION! 💥 Shutting down...');
    console.log(err.name, err.message);
    process.exit(1);
});

// CONNECT TO DATABASE
const DB = process.env.MONGODB_URI;

mongoose.connect(DB)
    .then(() => console.log('✅ DB connection successful!'))
    .catch(err => console.log('❌ DB connection failed:', err));

// START SERVER
const port = process.env.PORT || 5000;
const server = app.listen(port, () => {
    console.log(`🚀 App running on port ${port}...`);
});

// ERROR HANDLING: Handle Unhandled Rejections
process.on('unhandledRejection', err => {
    console.log('UNHANDLED REJECTION! 💥 Shutting down...');
    console.log(err.name, err.message);
    server.close(() => {
        process.exit(1);
    });
});
