const sql = require('mssql/msnodesqlv8');

const DB_SERVER = process.env.DB_SERVER || 'localhost\\SQLEXPRESS';

const config = {
  connectionString: `Driver={ODBC Driver 18 for SQL Server};Server=${DB_SERVER};Database=master;Trusted_Connection=yes;TrustServerCertificate=yes;`
};

async function testConnection() {
  try {
    console.log('Attempting to connect with connectionString...');
    await sql.connect(config);
    console.log(`Connected to ${DB_SERVER} successfully!`);
    process.exit(0);
  } catch (err1) {
    console.error(`Failed ${DB_SERVER}:`, err1.message);
    process.exit(1);
  }
}

testConnection();
