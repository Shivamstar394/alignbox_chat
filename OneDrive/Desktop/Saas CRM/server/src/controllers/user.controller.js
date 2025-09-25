const bcrypt = require('bcrypt');
const User = require('../models/user');

async function getUsers(req, res) {
  try {
    const tenantId = req.tenantId; // Assuming tenant middleware sets req.tenantId
    const users = await User.find({ tenantId }).select('-passwordHash -refreshTokenHash');
    res.send(users);
  } catch (error) {
    console.error('Error getting users:', error);
    res.status(500).send({ message: 'Internal server error' });
  }
}

async function getUser(req, res) {
  try {
    const { id } = req.params;
    const tenantId = req.tenantId;
    const user = await User.findOne({ _id: id, tenantId }).select('-passwordHash -refreshTokenHash');
    if (!user) return res.status(404).send({ message: 'User not found' });
    res.send(user);
  } catch (error) {
    console.error('Error getting user:', error);
    res.status(500).send({ message: 'Internal server error' });
  }
}

async function createUser(req, res) {
  try {
    const { email, name, role, password } = req.body;
    const tenantId = req.tenantId;
    const existingUser = await User.findOne({ email, tenantId });
    if (existingUser) return res.status(400).send({ message: 'User already exists' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({ email, name, role, passwordHash, tenantId });
    await user.save();
    res.status(201).send({ id: user._id, email: user.email, name: user.name, role: user.role });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).send({ message: 'Internal server error' });
  }
}

async function updateUser(req, res) {
  try {
    const { id } = req.params;
    const { name, role } = req.body;
    const tenantId = req.tenantId;
    const user = await User.findOneAndUpdate(
      { _id: id, tenantId },
      { name, role },
      { new: true }
    ).select('-passwordHash -refreshTokenHash');
    if (!user) return res.status(404).send({ message: 'User not found' });
    res.send(user);
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).send({ message: 'Internal server error' });
  }
}

async function deleteUser(req, res) {
  try {
    const { id } = req.params;
    const tenantId = req.tenantId;
    const user = await User.findOneAndDelete({ _id: id, tenantId });
    if (!user) return res.status(404).send({ message: 'User not found' });
    res.send({ message: 'User deleted' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).send({ message: 'Internal server error' });
  }
}

module.exports = { getUsers, getUser, createUser, updateUser, deleteUser };
