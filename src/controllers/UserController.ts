import { Request, Response } from 'express';
import { BaseController } from './baseController';
import { UserService } from '../services/UserService';

export class UserController extends BaseController {
  public static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const users = await UserService.getAll();
      UserController.handleSuccess(res, users);
    } catch (error) {
      UserController.handleError(res, error, 'Error retrieving users');
    }
  }

  public static async getById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const user = await UserService.getById(Number(id));
      UserController.handleSuccess(res, user);
    } catch (error) {
      UserController.handleError(res, error, 'Error retrieving user');
    }
  }

  public static async create(req: Request, res: Response): Promise<void> {
    try {
      const { name, email } = req.body;
      const insertId = await UserService.create({ name, email });
      UserController.handleSuccess(res, { id: insertId }, 201);
    } catch (error) {
      UserController.handleError(res, error, 'Error creating user');
    }
  }

  public static async update(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { name, email } = req.body;
      await UserService.update(Number(id), { name, email });
      UserController.handleSuccess(res, { message: 'User updated successfully' });
    } catch (error) {
      UserController.handleError(res, error, 'Error updating user');
    }
  }

  public static async delete(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await UserService.delete(Number(id));
      UserController.handleSuccess(res, { message: 'User deleted successfully' });
    } catch (error) {
      UserController.handleError(res, error, 'Error deleting user');
    }
  }
}
