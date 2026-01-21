const mysql = require('mysql2/promise');

let pool = null;

const connectDB = async () => {
  try {
    // First check if database exists, if not try to connect without it
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'Chouhan@2006',
      database: process.env.DB_NAME || 'library_management1',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 0,
      multipleStatements: true
    });

    // Test the connection
    const connection = await pool.getConnection();
    
    // Check if database exists
    const [databases] = await connection.execute(
      `SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME = ?`,
      [process.env.DB_NAME || 'library_management']
    );
    
    if (databases.length === 0) {
      connection.release();
      throw new Error(`Database '${process.env.DB_NAME || 'library_management'}' does not exist. Please run: npm run init-db`);
    }
    
    console.log('✅ Connected to MySQL database');
    connection.release();
    
    return pool;
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
    // Don't throw, let the server continue
    throw error;
  }
};

const getDB = () => {
  if (!pool) {
    throw new Error('Database pool not initialized. Call connectDB() first.');
  }
  return pool;
};

module.exports = {
  connectDB,
  getDB
};

