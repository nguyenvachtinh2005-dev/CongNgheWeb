const express = require("express");
const router = express.Router();

const {
  getUsers,
  updateUser,
  deleteManyUsers,
  deleteUser,
  disableUser,
  enableUser,
  updatePassword,
  // hồ sơ cá nhân
  getProfile,
  updateProfile
} = require("../controllers/user.controller");

router.get("/", getUsers);

router.put("/:id", updateUser);

router.put("/:id/disable", disableUser);
router.put("/:id/enable", enableUser);

// DELETE 1 USER
router.delete("/:id", deleteUser);

// DELETE MANY USERS
router.post("/bulk-delete", deleteManyUsers);

//update mật khẩu
router.put("/:id/password", updatePassword);


// hồ sơ cá nhân
router.get("/profile/:id", getProfile);
router.put("/profile/:id", updateProfile);

module.exports = router;