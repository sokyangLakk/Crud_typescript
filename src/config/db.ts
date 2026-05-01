import mysql from 'mysql2/promise';

// Create a connection pool to the MySQL database
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Set your database password here
  database: 'mvc_ts_api', // Set your database name here
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// 6. export module
export default pool;
