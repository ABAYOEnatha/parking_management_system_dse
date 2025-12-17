import pool from '../config/db.js';

class Vehicle {
  static async create({ plateNumber, vehicleType, userId }) {
    const [result] = await pool.execute(
      'INSERT INTO vehicles (plateNumber, vehicleType, userId) VALUES (?, ?, ?)',
      [plateNumber, vehicleType, userId]
    );
    return result.insertId;
  }

  static async findByPlateNumber(plateNumber) {
    const [rows] = await pool.execute('SELECT * FROM vehicles WHERE plateNumber = ?', [plateNumber]);
    return rows[0];
  }

  static async findByUserId(userId) {
    const [rows] = await pool.execute('SELECT * FROM vehicles WHERE userId = ?', [userId]);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute('SELECT * FROM vehicles WHERE vehicleId = ?', [id]);
    return rows[0];
  }
}

export default Vehicle;