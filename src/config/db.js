import dotenv from 'dotenv';
dotenv.config();

import mysql from 'mysql2';

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

connection.connect((err) => {
    if (err) {
        console.error('Database gagal connect:', err);
    } else {
        console.log('Berhasil connect ke database');
    }

});

export default connection;