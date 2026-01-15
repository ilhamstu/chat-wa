import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { adminOnly } from '../middleware/roleMiddleware.js';
import { queryAsync, executeAsync } from '../database/init.js';

const router = express.Router();

/**
 * GET /api/admin/users
 * Get all users (admin only)
 */
router.get('/users', adminOnly, async (req, res) => {
  try {
    const users = await queryAsync(
      'SELECT id, email, name, role, is_active, created_at FROM users ORDER BY created_at DESC'
    );
    
    res.json({
      success: true,
      data: users
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

/**
 * GET /api/admin/users/:userId
 * Get user details (admin only)
 */
router.get('/users/:userId', adminOnly, async (req, res) => {
  try {
    const { userId } = req.params;
    
    const users = await queryAsync(
      'SELECT id, email, name, role, is_active, created_at FROM users WHERE id = ?',
      [userId]
    );
    
    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({
      success: true,
      data: users[0]
    });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

/**
 * POST /api/admin/users
 * Create new user (admin only)
 * Body: { email, name, role }
 */
router.post('/users', adminOnly, async (req, res) => {
  try {
    const { email, name, role = 'user' } = req.body;
    
    // Validation
    if (!email || !name) {
      return res.status(400).json({ error: 'Email and name are required' });
    }
    
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role. Must be "user" or "admin"' });
    }
    
    // Check if email already exists
    const existing = await queryAsync(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );
    
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Email already exists' });
    }
    
    // Create new user
    const userId = uuidv4();
    
    await executeAsync(
      'INSERT INTO users (id, email, name, role, is_active) VALUES (?, ?, ?, ?, ?)',
      [userId, email, name, role, true]
    );
    
    console.log(`✅ Admin created new user: ${email} (role: ${role})`);
    
    res.json({
      success: true,
      message: 'User created successfully',
      data: {
        id: userId,
        email,
        name,
        role,
        is_active: true
      }
    });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

/**
 * PUT /api/admin/users/:userId
 * Update user details (admin only)
 * Body: { name, role, is_active }
 */
router.put('/users/:userId', adminOnly, async (req, res) => {
  try {
    const { userId } = req.params;
    const { name, role, is_active } = req.body;
    
    // Check user exists
    const users = await queryAsync(
      'SELECT * FROM users WHERE id = ?',
      [userId]
    );
    
    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const user = users[0];
    
    // Prepare update fields
    const updates = [];
    const params = [];
    
    if (name !== undefined) {
      updates.push('name = ?');
      params.push(name);
    }
    
    if (role !== undefined) {
      if (!['user', 'admin'].includes(role)) {
        return res.status(400).json({ error: 'Invalid role. Must be "user" or "admin"' });
      }
      updates.push('role = ?');
      params.push(role);
    }
    
    if (is_active !== undefined) {
      updates.push('is_active = ?');
      params.push(is_active);
    }
    
    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }
    
    params.push(userId);
    
    // Prevent deactivating the last admin
    if (role === false || is_active === false) {
      const admins = await queryAsync(
        'SELECT COUNT(*) as count FROM users WHERE role = "admin" AND is_active = true'
      );
      
      if (admins[0].count === 1 && user.role === 'admin') {
        return res.status(400).json({ error: 'Cannot deactivate the last admin user' });
      }
    }
    
    await executeAsync(
      `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
      params
    );
    
    console.log(`✅ Admin updated user: ${user.email}`);
    
    res.json({
      success: true,
      message: 'User updated successfully'
    });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

/**
 * DELETE /api/admin/users/:userId
 * Delete user (admin only)
 */
router.delete('/users/:userId', adminOnly, async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Prevent deleting yourself
    if (userId === req.user.id) {
      return res.status(400).json({ error: 'Cannot delete your own account' });
    }
    
    // Check user exists
    const users = await queryAsync(
      'SELECT * FROM users WHERE id = ?',
      [userId]
    );
    
    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const user = users[0];
    
    // Prevent deleting the last admin
    if (user.role === 'admin') {
      const admins = await queryAsync(
        'SELECT COUNT(*) as count FROM users WHERE role = "admin" AND is_active = true'
      );
      
      if (admins[0].count === 1) {
        return res.status(400).json({ error: 'Cannot delete the last admin user' });
      }
    }
    
    await executeAsync(
      'DELETE FROM users WHERE id = ?',
      [userId]
    );
    
    console.log(`✅ Admin deleted user: ${user.email}`);
    
    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

/**
 * POST /api/admin/users/:userId/toggle-active
 * Toggle user active status (admin only)
 */
router.post('/users/:userId/toggle-active', adminOnly, async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Check user exists
    const users = await queryAsync(
      'SELECT * FROM users WHERE id = ?',
      [userId]
    );
    
    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const user = users[0];
    const newStatus = !user.is_active;
    
    // Prevent deactivating the last active admin
    if (newStatus === false && user.role === 'admin') {
      const activeAdmins = await queryAsync(
        'SELECT COUNT(*) as count FROM users WHERE role = "admin" AND is_active = true'
      );
      
      if (activeAdmins[0].count === 1) {
        return res.status(400).json({ error: 'Cannot deactivate the last active admin user' });
      }
    }
    
    await executeAsync(
      'UPDATE users SET is_active = ? WHERE id = ?',
      [newStatus, userId]
    );
    
    console.log(`✅ Admin toggled user active status: ${user.email} -> ${newStatus}`);
    
    res.json({
      success: true,
      message: `User ${newStatus ? 'activated' : 'deactivated'} successfully`,
      data: {
        is_active: newStatus
      }
    });
  } catch (error) {
    console.error('Error toggling user status:', error);
    res.status(500).json({ error: 'Failed to toggle user status' });
  }
});

export default router;
