import dotenv from 'dotenv';
dotenv.config();

import app from './src/app.js';
import db from './src/config/db.js';

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});