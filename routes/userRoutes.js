const express = require("express");
const router = express.Router();

const {
  getUsers,
  getUserById,
  createNewUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

//define routes
router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", createNewUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;
