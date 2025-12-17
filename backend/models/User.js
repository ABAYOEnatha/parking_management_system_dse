import pool from '../config/db.js';
import bcrypt from 'bcrypt';

class User {
  static async create({ fullName, phone, password, role }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      'INSERT INTO users (fullName, phone, password, role) VALUES (?, ?, ?, ?)',
      [fullName, phone, hashedPassword, role]
    );
    return result.insertId;
  }

  static async findByName(fullName) {
    const [rows] = await pool.execute('SELECT * FROM users WHERE fullName = ?', [fullName]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await pool.execute('SELECT userId, fullName, phone, role FROM users WHERE userId = ?', [id]);
    return rows[0];
  }

  static async verifyPassword(password, hashedPassword) {
    return bcrypt.compare(password, hashedPassword);
  }
}

export default User;