'use client';

import { useEffect, useState } from 'react';
import './page.css';

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validateName = (name) => {
  return name.trim().length >= 2;
};

export default function Home() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/users');
      if (!res.ok) throw new Error('Failed to fetch users');
      const data = await res.json();
      setUsers(data);
      setError('');
    } catch (err) {
      setError('Failed to load users. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Add new user with validation
  const addUser = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!validateName(name)) {
      setError('Name must be at least 2 characters long');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim() }),
      });

      if (!res.ok) throw new Error('Failed to add user');

      setName('');
      setEmail('');
      setSuccess('User added successfully!');
      await fetchUsers();
    } catch (err) {
      setError('Failed to add user. Please try again.');
      console.error(err);
    }
  };

  // Start editing user
  const startEdit = (user) => {
    setEditingId(user.id);
    setEditName(user.name);
    setEditEmail(user.email);
    setError('');
    setSuccess('');
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
    setEditEmail('');
  };

  // Update user
  const updateUser = async (id) => {
    setError('');
    setSuccess('');

    // Validation
    if (!validateName(editName)) {
      setError('Name must be at least 2 characters long');
      return;
    }
    if (!validateEmail(editEmail)) {
      setError('Please enter a valid email address');
      return;
    }

    try {
      const res = await fetch(`/api/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: editName.trim(), email: editEmail.trim() }),
      });

      if (!res.ok) throw new Error('Failed to update user');

      setSuccess('User updated successfully!');
      setEditingId(null);
      await fetchUsers();
    } catch (err) {
      setError('Failed to update user. Please try again.');
      console.error(err);
    }
  };

  // Delete user with confirmation
  const deleteUser = async (id, userName) => {
    if (!confirm(`Are you sure you want to delete ${userName}?`)) return;

    try {
      const res = await fetch(`/api/users/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete user');
      setSuccess('User deleted successfully!');
      await fetchUsers();
    } catch (err) {
      setError('Failed to delete user. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>👥 User Management</h1>
        <p className="subtitle">Create, view, and manage users</p>

        {/* Form Section */}
        <form onSubmit={addUser} className="form">
          <div className="form-group">
            <input
              type="text"
              placeholder="Enter full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input"
              required
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            ➕ Add User
          </button>
        </form>

        {/* Messages */}
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {/* Users List Section */}
        <div className="users-section">
          <h2>Users List</h2>
          {loading ? (
            <p className="loading">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="empty-state">No users found. Add one to get started!</p>
          ) : (
            <div className="users-grid">
              {users.map((user) => (
                <div key={user.id} className={`user-card ${editingId === user.id ? 'editing' : ''}`}>
                  {editingId === user.id ? (
                    // Edit Mode
                    <div className="edit-form">
                      <div className="form-group">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="input-small"
                          placeholder="Name"
                        />
                      </div>
                      <div className="form-group">
                        <input
                          type="email"
                          value={editEmail}
                          onChange={(e) => setEditEmail(e.target.value)}
                          className="input-small"
                          placeholder="Email"
                        />
                      </div>
                      <div className="button-group">
                        <button
                          onClick={() => updateUser(user.id)}
                          className="btn btn-success btn-small"
                        >
                          ✅ Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="btn btn-secondary btn-small"
                        >
                          ❌ Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    // View Mode
                    <>
                      <div className="user-info">
                        <h3>{user.name}</h3>
                        <p>{user.email}</p>
                      </div>
                      <div className="button-group">
                        <button
                          onClick={() => startEdit(user)}
                          className="btn btn-warning btn-small"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => deleteUser(user.id, user.name)}
                          className="btn btn-danger btn-small"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
