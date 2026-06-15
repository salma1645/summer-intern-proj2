const User = require('../models/User');
const { ValidationError, UniqueConstraintError } = require('sequelize');

// CREATE - POST /users
exports.createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'Both "name" and "email" are required' });
    }

    const user = await User.create({ name, email });
    res.status(201).json(user);
  } catch (err) {
    if (err instanceof UniqueConstraintError) {
      return res.status(409).json({ error: 'A user with this email already exists' });
    }
    if (err instanceof ValidationError) {
      return res.status(400).json({ error: err.errors.map(e => e.message) });
    }
    res.status(500).json({ error: 'Something went wrong' });
  }
};

// READ ALL - GET /users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json({ users });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
};

// READ ONE - GET /users/:id
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
};

// UPDATE - PUT /users/:id
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const { name, email } = req.body;
    await user.update({
      name: name ?? user.name,
      email: email ?? user.email
    });

    res.json(user);
  } catch (err) {
    if (err instanceof UniqueConstraintError) {
      return res.status(409).json({ error: 'A user with this email already exists' });
    }
    if (err instanceof ValidationError) {
      return res.status(400).json({ error: err.errors.map(e => e.message) });
    }
    res.status(500).json({ error: 'Something went wrong' });
  }
};

// DELETE - DELETE /users/:id
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    await user.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
};
