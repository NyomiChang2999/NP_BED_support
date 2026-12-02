const sql = require('mssql');
const dbConfig = require('./dbConfig');

async function testConnection() {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection.request().query(`
      SELECT
        @@VERSION AS version,
        DB_NAME() AS current_database,
        SYSTEM_USER AS login_name,
        GETUTCDATE() AS utc_now
    `);
    console.log('Connected:', result.recordset);
  } catch (err) {
    console.error('Connection failed:', err);
    process.exitCode = 1;
  } finally {
    if (connection) {
      await connection.close();
    }
  }
}

testConnection();
