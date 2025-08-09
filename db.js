import mysql from 'mysql2/promise';

const db = mysql.createPool({
  host: 'localhost',
  user: 'administrador',       
  password: 'administrador',       
  database: 'clinica.sql' 
});

export default db;
