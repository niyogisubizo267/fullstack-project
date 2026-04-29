require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MySQL connection pool to 'anitha' DB
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: 'anitha',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test connection
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connected to MySQL database "anitha"');
    connection.release();
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
  }
}

// GET all employees
app.get('/employees', async (req, res) => {
  try {
    const [rows] = await pool.execute(
'SELECT employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, department FROM employee'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch employees' });
  }
});

// POST add employee
app.post('/employees', async (req, res) => {
const { employeeNumber, firstName, lastName, position, address, telephone, gender, hiredDate, department } = req.body;
  try {
    await pool.execute(
'INSERT INTO employee (employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, department) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [employeeNumber, firstName, lastName, position, address, telephone, gender, hiredDate, department || '']
    );
    res.status(201).json({ message: 'Employee added successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add employee' });
  }
});

// DELETE employee
app.delete('/employees/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.execute('DELETE FROM employee WHERE employeeNumber = ?', [id]);
    res.json({ message: 'Employee deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete employee' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  testConnection();
});

