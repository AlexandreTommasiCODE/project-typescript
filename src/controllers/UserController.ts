import { User, CreateUserDTO, UserModel } from '../models/User';
import { ValidationError } from '../utils/errors';

export class UserController {
  private users: Map<string, UserModel> = new Map();

  async createUser(dto: CreateUserDTO): Promise<User> {
    this.validateEmail(dto.email);
    this.validatePassword(dto.password);

    const user: User = {
      id: this.generateUserId(),
      email: dto.email,
      name: dto.name,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const userModel = new UserModel(user);
    this.users.set(user.id, userModel);

    return user;
  }

  async getUser(userId: string): Promise<User | null> {
    const user = this.users.get(userId);
    return user || null;
  }

  async updateUser(userId: string, updates: Partial<User>): Promise<User | null> {
    const user = this.users.get(userId);
    if (!user) return null;

    if (updates.name) {
      user.updateName(updates.name);
    }

    return user;
  }

  async deleteUser(userId: string): Promise<boolean> {
    return this.users.delete(userId);
  }

  async listUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  private validateEmail(email: string): void {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new ValidationError('Invalid email format');
    }
  }

  private validatePassword(password: string): void {
    if (password.length < 8) {
      throw new ValidationError('Password must be at least 8 characters');
    }
  }

  private generateUserId(): string {
    return `USER-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
