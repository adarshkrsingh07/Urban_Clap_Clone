const mysql = require('mysql');

// Create a connection to the database
const connection = mysql.createConnection({
  host: 'localhost',    // MySQL host
  user: 'root', // Your MySQL username
  password: 'Adarsh@3107', // Your MySQL password
  database: 'urban' // Your database name
});

// Connect to the database
connection.connect((err) => {
  if (err) {
    console.error('Error unable to connect to the database check for the assistance:', err.stack);
    return;
  }
  console.log('Connecting to my sql id by my SQLID' + connection.threadId);
});

connection.query('SELECT * FROM yourTableName', (err, results) => {
    if (err) throw err;
    console.log(results);
});

  connection.end((err) => {
    if (err) {
      console.error('Error ending the connection:', err.stack);
      return;
    }
    console.log('MySQL connection closed.');
});