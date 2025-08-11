const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 5030;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL connection using promise-based API
const db = mysql.createConnection({
    host: 'localhost', 
    user: 'root', 
    password: '', 
    database: 'mvdb1',
});

// Use promise API for async/await
const promiseDb = db.promise();  // This converts the db connection to return promises

db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL database:', err.stack);
    return;
  }
  console.log('Connected to MySQL database.');
});

// Handle registration form submission
app.post('/register', async (req, res) => {
    const {
      fullName,
      email,
      address,
      city,
      state,
      zipcode,
      name,
      card,
      month,
      year,
      ccv,
    } = req.body;
  
    // Basic input validation
    if (
      !fullName ||
      !email ||
      !address ||
      !city ||
      !state ||
      !zipcode ||
      !name ||
      !card ||
      !month ||
      !year ||
      !ccv
    ) {
      return res.status(400).json({ message: 'All fields are required' });
    }
  
    try {
      // Use promise-based API here for query execution
      const [result] = await promiseDb.execute(
        `INSERT INTO bank (fullName, email, address, city, state, zipcode, cardType, cardNumber, expMonth, expYear, ccv)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          fullName,
          email,
          address,
          city,
          state,
          zipcode,
          name,
          card,
          month,
          year,
          ccv,
        ]
      );
  
      // Respond with success message and the ID of the inserted user
      res.status(200).json({
        message: 'Registration successful',
        userId: result.insertId,  // This gives you the ID of the newly inserted row
      });
    } catch (error) {
      console.error('Error details:', error);
      res.status(500).json({
        message: 'An error occurred while processing your request',
        error: error.message,
      });
    }
  });

  // Get all registered users
app.get('/users', async (req, res) => {
    try {
      const [users] = await promiseDb.execute('SELECT * FROM bank');
      res.status(200).json({ users });
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({
        message: 'An error occurred while fetching users',
        error: error.message,
      });
    }
  });
  
  

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
