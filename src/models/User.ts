import pool from '../config/db';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export interface User {
  id?: number;
  name: string;
  email: string;
}

// 2. class
export class UserModel {
  // 3. static method in model
  public static async getAllUsers(): Promise<User[]> {
    // 7. async/await
    const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM users');
    return rows as User[];
  }

  public static async getUserById(id: number): Promise<User | null> {
    const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM users WHERE id = ?', [id]);
    if (rows.length === 0) return null;
    return rows[0] as User;
  }

  public static async createUser(user: User): Promise<number> {
    // 5. destructuring object
    const { name, email } = user;
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO users (name, email) VALUES (?, ?)',
      [name, email]
    );
    return result.insertId;
  }

  public static async updateUser(id: number, user: Partial<User>): Promise<boolean> {
    const { name, email } = user;
    const [result] = await pool.query<ResultSetHeader>(
      'UPDATE users SET name = ?, email = ? WHERE id = ?',
      [name, email, id]
    );
    return result.affectedRows > 0;
  }

  public static async deleteUser(id: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}
