import { database, User } from '../database/database';
import { fetchUsers } from './graphqlService';

export interface CreateUserInput {
  name: string;
  email?: string;
  role: string;
}

export interface UpdateUserInput {
  name?: string;
  email?: string;
  role?: string;
}

export const userService = {
  async syncUsers(): Promise<void> {
    try {
      const users = await fetchUsers();
      await database.syncUsers(users);
    } catch (error) {
      console.error('Error syncing users:', error);
      throw error;
    }
  },

  async getAllUsers(): Promise<User[]> {
    return database.getAllUsers();
  },

  async getUsersByRole(role: string): Promise<User[]> {
    return database.getUsersByRole(role);
  },

  async searchUsers(searchText: string, role?: string): Promise<User[]> {
    return database.searchUsers(searchText, role);
  },

  async createUser(input: CreateUserInput): Promise<User> {
    const id = `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    await database.createUser({
      id,
      name: input.name,
      email: input.email,
      role: input.role,
    });
    
    const users = await database.getAllUsers();
    const user = users.find((u) => u.id === id);
    if (!user) {
      throw new Error('Failed to create user');
    }
    return user;
  },

  async updateUser(userId: string, input: UpdateUserInput): Promise<void> {
    await database.updateUser(userId, input);
  },

  async deleteUser(userId: string): Promise<void> {
    await database.deleteUser(userId);
  },
};

