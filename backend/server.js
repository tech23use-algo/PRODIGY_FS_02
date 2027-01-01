require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const dns = require('node:dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();

const app = express();

const employeeRoutes = require('./routes/employeeRoutes');

app.use(cors({
    origin: 'http://localhost:4200',
    credentials: true
}));

app.use(express.json());

app.use('/api/employees', employeeRoutes);

app.get('/', (req, res) => {
    res.send('Employee Management API is running!');
});

const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    }
    catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();