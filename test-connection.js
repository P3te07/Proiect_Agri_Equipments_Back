const sql = require('mssql');

const config = {
    server: 'localhost',
    port: 1433,
    database: 'Agri_Lease',
    user: 'ag_app_user',
    password: 'HelloWorld!',
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

async function testConnection() {
    try {
        await sql.connect(config);
        console.log('✅ Connected to SQL Server successfully!');
        await sql.close();
    } catch (err) {
        console.error('❌ Connection failed:', err.message);
    }
}

testConnection();