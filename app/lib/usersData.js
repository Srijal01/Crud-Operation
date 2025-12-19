/**
 * Shared in-memory user database
 * This file is imported by both /api/users routes to ensure
 * data consistency across all API endpoints.
 * 
 * Note: This is reset on server restart. For production, use a real database.
 */

class UsersStore {
  constructor() {
    this.users = [
      { id: 1, name: 'Ram Kumar', email: 'ram@gmail.com' },
      { id: 2, name: 'Shyam Singh', email: 'shyam@gmail.com' },
    ];
  }

  getAll() {
    return this.users;
  }

  getUserById(id) {
    return this.users.find((u) => u.id === id);
  }

  getUserIndex(id) {
    return this.users.findIndex((u) => u.id === id);
  }

  addUser(user) {
    this.users.push(user);
    return user;
  }

  updateUser(id, updatedData) {
    const index = this.getUserIndex(id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...updatedData };
      return this.users[index];
    }
    return null;
  }

  deleteUser(id) {
    const index = this.getUserIndex(id);
    if (index !== -1) {
      const deletedUser = this.users[index];
      this.users.splice(index, 1);
      return deletedUser;
    }
    return null;
  }

  emailExists(email, excludeId = null) {
    return this.users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.id !== excludeId
    );
  }
}

// Create singleton instance
const usersStore = new UsersStore();

export default usersStore;
