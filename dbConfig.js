const dbConfig = {
  server:   'db' ,
  port:     1433,

  user:     'sa',
  password: process.env.MSSQL_SA_PASSWORD,
  database: 'NPBookstore',

  options: {
    trustServerCertificate: true, // local development
  },
};

module.exports = dbConfig;

