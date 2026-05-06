import { UserModel, User } from '../models/User';
import { HttpError } from '../controllers/baseController';


export class UserService {
  private static assert(condition: any, status: number, message: string): asserts condition {
    if (!condition) throw new HttpError(status, message);
  }

  public static async getAll(): Promise<User[]> {
    return UserModel.getAllUsers();
  }

  public static async getById(id: number): Promise<User> {
    UserService.validateId(id);
    const user = await UserModel.getUserById(id);
    UserService.assert(user, 404, 'User not found');
    return user;
  }

  public static async create(input: Partial<User>): Promise<number> {
    const { name, email } = input;
    UserService.assert(name && email, 400, 'Name and email are required');
    UserService.assert(UserService.isValidEmail(email as string), 400, 'Invalid email format');
    return UserModel.createUser({ name: name as string, email: email as string });
  }

  public static async update(id: number, input: Partial<User>): Promise<void> {
    UserService.validateId(id);
    const { name, email } = input;
    UserService.assert(name || email, 400, 'At least one field (name or email) is required');
    UserService.assert(!email || UserService.isValidEmail(email), 400, 'Invalid email format');
    const updated = await UserModel.updateUser(id, { name, email } as User);
    UserService.assert(updated, 404, 'User not found or not modified');
  }

  public static async delete(id: number): Promise<void> {
    UserService.validateId(id);
    const deleted = await UserModel.deleteUser(id);
    UserService.assert(deleted, 404, 'User not found');
  }

  private static validateId(id: number): void {
    UserService.assert(Number.isInteger(id) && id > 0, 400, 'Invalid id parameter');
  }

  private static isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}
