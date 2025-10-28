import { getAllUsers } from "../models/UserModel.js";

export const fetchUsers = async (req, res) => {
  const users = await getAllUsers();
  res.json(users);
};