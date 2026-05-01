import { Request, Response } from 'express';
import { UserModel, User } from '../models/User';

export class UserController {
  // 4. create method in controller
  public async getAll(req: Request, res: Response): Promise<void> {
    // 8. try/catch
    try {
      // 7. async/await
      const users = await UserModel.getAllUsers();
      res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ message: 'Error retrieving users', error });
    }
  }

  public async getById(req: Request, res: Response): Promise<void> {
    try {
      // 5. destructuring object
      const { id } = req.params;
      const user = await UserModel.getUserById(Number(id));
      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }
      res.status(200).json(user);
    } catch (error) {
      res.status(500).json({ message: 'Error retrieving user', error });
    }
  }

  public async create(req: Request, res: Response): Promise<void> {
    try {
      const { name, email } = req.body;
      if (!name || !email) {
        res.status(400).json({ message: 'Name and email are required' });
        return;
      }
      const newUser: User = { name, email };
      const insertId = await UserModel.createUser(newUser);
      res.status(201).json({ message: 'User created successfully', id: insertId });
    } catch (error) {
      res.status(500).json({ message: 'Error creating user', error });
    }
  }

  public async update(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { name, email } = req.body;
      const updated = await UserModel.updateUser(Number(id), { name, email });
      if (!updated) {
        res.status(404).json({ message: 'User not found or not modified' });
        return;
      }
      res.status(200).json({ message: 'User updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error updating user', error });
    }
  }

  public async delete(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const deleted = await UserModel.deleteUser(Number(id));
      if (!deleted) {
        res.status(404).json({ message: 'User not found' });
        return;
      }
      res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting user', error });
    }
  }
}
