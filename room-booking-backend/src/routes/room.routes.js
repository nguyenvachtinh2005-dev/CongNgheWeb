const express = require("express");

const router = express.Router();

const {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
  deleteManyRooms,
  updateRoomStatus,
  getAllRooms,
  getStudentRooms
} = require("../controllers/room.controller");

router.get("/", getRooms);
router.get("/all", getAllRooms);
router.get("/student", getStudentRooms);
router.get("/:id", getRoomById);
router.post("/", createRoom);
router.put("/:id", updateRoom);
router.delete("/:id", deleteRoom);
router.delete("/", deleteManyRooms);
router.patch("/:id/status", updateRoomStatus);



module.exports = router;