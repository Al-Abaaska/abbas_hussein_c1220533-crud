const userModel = require("../models/userModel");

const createUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    const id = await userModel.createUser(name, email);
    res.status(201).json({ id, name, email });
  } catch (error) {
    res.status(500).json({ message: "Failed to create user" });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await userModel.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

const getUser = async (req, res) => {
  try {
    const user = await userModel.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user" });
  }
};

const updateUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    const affected = await userModel.updateUser(
      req.params.id,
      name,
      email
    );
    if (!affected) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User updated" });
  } catch (error) {
    res.status(500).json({ message: "Update failed" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const affected = await userModel.deleteUser(req.params.id);
    if (!affected) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};

module.exports = {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser
};
