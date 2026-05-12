const mysql = require('mysql2');
const db = mysql.createConnection({
  host: 'localhost',     //crediantals of my sql database
  user: 'root',
  password: '1234',
  database: 'talkgenie',
  port: 3306
});
db.connect((err) => {
  if (err) {
    console.error('❌ MySQL connection failed:', err);//hacke the connection if not succed throws error
    return;
  }
  console.log('✅ MySQL connected to talkgenie database');// shows sucessful command in conole
});

module.exports = db;