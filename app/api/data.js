/**
 * Shared in-memory user database
 * This file is imported by both /api/users routes to ensure
 * data consistency across all API endpoints.
 * 
 * Note: This is reset on server restart. For production, use a real database.
 */

export let users = [
  { id: 1, name: 'Ram Kumar', email: 'ram@gmail.com' },
  { id: 2, name: 'Shyam Singh', email: 'shyam@gmail.com' },
];

export const getUserById = (id) => {
  return users.find((u) => u.id === id);
};

export const getUserIndex = (id) => {
  return users.findIndex((u) => u.id === id);
};

export const addUser = (user) => {
  users.push(user);
  return user;
};

export const updateUser = (id, updatedData) => {
  const index = getUserIndex(id);
  if (index !== -1) {
    users[index] = { ...users[index], ...updatedData };
    return users[index];
  }
  return null;
};

export const deleteUser = (id) => {
  const index = getUserIndex(id);
  if (index !== -1) {
    const deletedUser = users[index];
    users.splice(index, 1);
    return deletedUser;
  }
  return null;
};

export const emailExists = (email, excludeId = null) => {
  return users.some(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.id !== excludeId
  );
};
