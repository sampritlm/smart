const sql = require('msnodesqlv8');

const DATABASE_NAME = process.env.DB_NAME || 'smart_db';
const DB_SERVER = process.env.DB_SERVER || 'localhost\\SQLEXPRESS';
const BASE_CONN_STR = `Driver={ODBC Driver 18 for SQL Server};Server=${DB_SERVER};Trusted_Connection=yes;TrustServerCertificate=yes;`;
const MASTER_CONN_STR = `${BASE_CONN_STR}Database=master;`;
const APP_CONN_STR = `${BASE_CONN_STR}Database=${DATABASE_NAME};`;

// Promise wrapper for msnodesqlv8 queries
function query(connStr, q, params = []) {
  return new Promise((resolve, reject) => {
    sql.query(connStr, q, params, (err, rows) => {
      if (err) {
        return reject(err);
      }
      resolve(rows); // rows is an array of objects
    });
  });
}

async function initDB() {
  try {
    // 1. Connect to master to create database if it doesn't exist
    const dbs = await query(MASTER_CONN_STR, `SELECT name FROM master.dbo.sysdatabases WHERE name = ?`, [DATABASE_NAME]);
    
    if (dbs.length === 0) {
      console.log(`Creating database ${DATABASE_NAME}...`);
      await query(MASTER_CONN_STR, `CREATE DATABASE ${DATABASE_NAME}`);
      
      // Wait a moment for DB to be ready
      await new Promise(r => setTimeout(r, 1000));
    }

    console.log('Connected to MS SQL Server successfully');

    // 2. Create tables
    await query(APP_CONN_STR, `
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='users' AND xtype='U')
      CREATE TABLE users (
        id INT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(255) NOT NULL,
        email NVARCHAR(255) NOT NULL UNIQUE,
        password_hash NVARCHAR(255) NOT NULL,
        role NVARCHAR(50) DEFAULT 'user',
        created_at DATETIME DEFAULT GETDATE()
      );
    `);

    await query(APP_CONN_STR, `
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='profiles' AND xtype='U')
      CREATE TABLE profiles (
        id INT IDENTITY(1,1) PRIMARY KEY,
        user_id INT NOT NULL,
        profile_data NVARCHAR(MAX),
        is_complete BIT DEFAULT 0,
        created_at DATETIME DEFAULT GETDATE(),
        updated_at DATETIME DEFAULT GETDATE(),
        CONSTRAINT FK_User_Profile FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );
    `);

    console.log('Database and tables initialized successfully.');
  } catch (error) {
    console.error('Error initializing MS SQL database:', error);
    process.exit(1);
  }
}

const dbPromise = initDB();

module.exports = {
  queryApp: async (q, params) => {
    await dbPromise;
    return query(APP_CONN_STR, q, params);
  }
};
