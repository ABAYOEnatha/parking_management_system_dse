import fs from 'fs';
import pool from './config/db.js';

const initDB = async () => {
  try {
    const sql = fs.readFileSync('NSCPMS.sql', 'utf8');
    const statements = sql.split(';').filter(stmt => stmt.trim());
    
    // First, alter table to make fullName unique and drop phone unique if exists
    try {
      await pool.execute('ALTER TABLE users ADD UNIQUE (fullName)');
      console.log('Made fullName unique');
    } catch (err) {
      // Ignore if already unique
    }
    try {
      await pool.execute('ALTER TABLE users DROP INDEX phone');
      console.log('Dropped phone unique index');
    } catch (err) {
      // Ignore if not exists
    }
    
    for (const statement of statements) {
      if (statement.trim()) {
        await pool.execute(statement);
      }
    }
    
    console.log('Database initialized successfully');
    process.exit(0);
  } catch (err) {
    console.error('Error initializing database:', err.message);
    process.exit(1);
  }
};

initDB();