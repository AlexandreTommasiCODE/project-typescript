export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserDTO {
  email: string;
  name: string;
  password: string;
}

export type UserRole = 'admin' | 'customer' | 'seller';

export interface UpdateUserDTO {
  name?: string;
  email?: string;
}

export class UserModel implements User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  private role: UserRole;

  constructor(data: User, role: UserRole = 'customer') {
    this.id = data.id;
    this.email = data.email;
    this.name = data.name;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
    this.role = role;
  }

  getRole(): UserRole {
    return this.role;
  }

  isAdmin(): boolean {
    return this.role === 'admin';
  }

  updateName(newName: string): void {
    this.name = newName;
    this.updatedAt = new Date();
  }

  updateEmail(newEmail: string): void {
    this.email = newEmail;
    this.updatedAt = new Date();
  }

  isSeller(): boolean {
    return this.role === 'seller';
  }
}
