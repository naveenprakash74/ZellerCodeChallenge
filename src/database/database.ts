import SQLite from 'react-native-sqlite-storage';

SQLite.DEBUG(true);
SQLite.enablePromise(true);

export interface User {
  id: string;
  name: string;
  email?: string;
  role: string;
  createdAt: number;
  updatedAt: number;
}

class Database {
  private db: SQLite.SQLiteDatabase | null = null;

  async init(): Promise<void> {
    try {
      this.db = await SQLite.openDatabase({
        name: 'ZellerDB.db',
        location: 'default',
      });

      await this.createTables();
    } catch (error) {
      console.error('Database initialization error:', error);
      throw error;
    }
  }

  private async createTables(): Promise<void> {
    if (!this.db) return;

    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT,
        role TEXT NOT NULL,
        createdAt INTEGER NOT NULL,
        updatedAt INTEGER NOT NULL
      );
    `;

    await this.db.executeSql(createTableQuery);
  }

  async getAllUsers(): Promise<User[]> {
    if (!this.db) {
      await this.init();
    }

    const [results] = await this.db!.executeSql(
      'SELECT * FROM users ORDER BY name ASC'
    ) as [SQLite.ResultSet];

    const users: User[] = [];
    for (let i = 0; i < results.rows.length; i++) {
      users.push(results.rows.item(i));
    }

    return users;
  }

  async getUsersByRole(role: string): Promise<User[]> {
    if (!this.db) {
      await this.init();
    }

    const [results] = await this.db!.executeSql(
      'SELECT * FROM users WHERE role = ? ORDER BY name ASC',
      [role]
    ) as [SQLite.ResultSet];

    const users: User[] = [];
    for (let i = 0; i < results.rows.length; i++) {
      users.push(results.rows.item(i));
    }

    return users;
  }

  async searchUsers(searchText: string, role?: string): Promise<User[]> {
    if (!this.db) {
      await this.init();
    }

    let query = 'SELECT * FROM users WHERE name LIKE ?';
    const params: any[] = [`%${searchText}%`];

    if (role) {
      query += ' AND role = ?';
      params.push(role);
    }

    query += ' ORDER BY name ASC';

    const [results] = await this.db!.executeSql(query, params) as [SQLite.ResultSet];

    const users: User[] = [];
    for (let i = 0; i < results.rows.length; i++) {
      users.push(results.rows.item(i));
    }

    return users;
  }

  async createUser(user: Omit<User, 'createdAt' | 'updatedAt'>): Promise<void> {
    if (!this.db) {
      await this.init();
    }

    const now = Date.now();
    await this.db!.executeSql(
      'INSERT INTO users (id, name, email, role, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)',
      [user.id, user.name, user.email || null, user.role, now, now]
    );
  }

  async updateUser(id: string, updates: Partial<Omit<User, 'id' | 'createdAt'>>): Promise<void> {
    if (!this.db) {
      await this.init();
    }

    const updateFields: string[] = [];
    const values: any[] = [];

    if (updates.name !== undefined) {
      updateFields.push('name = ?');
      values.push(updates.name);
    }
    if (updates.email !== undefined) {
      updateFields.push('email = ?');
      values.push(updates.email || null);
    }
    if (updates.role !== undefined) {
      updateFields.push('role = ?');
      values.push(updates.role);
    }

    updateFields.push('updatedAt = ?');
    values.push(Date.now());
    values.push(id);

    await this.db!.executeSql(
      `UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`,
      values
    );
  }

  async deleteUser(id: string): Promise<void> {
    if (!this.db) {
      await this.init();
    }

    await this.db!.executeSql('DELETE FROM users WHERE id = ?', [id]);
  }

  async syncUsers(users: Omit<User, 'createdAt' | 'updatedAt'>[]): Promise<void> {
    if (!this.db) {
      await this.init();
    }

    await this.db!.executeSql('BEGIN TRANSACTION');

    try {
      for (const user of users) {
        const [existing] = await this.db!.executeSql(
          'SELECT id FROM users WHERE id = ?',
          [user.id]
        );

        if (existing.rows.length > 0) {
          // Update existing
          await this.updateUser(user.id, {
            name: user.name,
            email: user.email,
            role: user.role,
          });
        } else {
          // Insert new
          await this.createUser(user);
        }
      }

      await this.db!.executeSql('COMMIT');
    } catch (error) {
      await this.db!.executeSql('ROLLBACK');
      throw error;
    }
  }
}

export const database = new Database();

