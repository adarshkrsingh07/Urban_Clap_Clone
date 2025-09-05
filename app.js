const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');

// Initialize Express app
const app = express();
const port = 3306;

// Middleware
app.use(bodyParser.json());

// MySQL connection setup
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Adarsh@3107',  // Add your MySQL password
    database: 'urban'
});

// Connect to MySQL
db.connect(err => {
    if (err) {
        console.error('Error connecting to the database: ', err);
        return;
    }
    console.log('Connected to the MySQL database');
});

// POST endpoint to store phone number
app.post('/store-phone', (req, res) => {
    const phoneNumber = req.body.phone_number;

    if (!phoneNumber) {
        return res.status(400).json({ success: false, message: 'Phone number is required' });
    }

    // Insert phone number into the database
    const query = 'INSERT INTO users (phone_number) VALUES (?)';
    db.query(query, [phoneNumber], (err, result) => {
        if (err) {
            console.error('Error inserting phone number:', err);
            return res.status(500).json({ success: false, message: 'Error saving phone number' });
        }
        res.status(200).json({ success: true, message: 'Phone number saved successfully' });
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
