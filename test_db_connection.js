const sql = require('mssql');

const dbConfig = {
  server: 'db',
  port: 1433,

  user: 'sa',
  password: process.env.MSSQL_SA_PASSWORD || 'MSDB4msce',

  options: {
    trustServerCertificate: true,
  },
};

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
