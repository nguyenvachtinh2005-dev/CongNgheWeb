const express = require("express");
const router = express.Router();

const {
    getBookings,
    approveBooking,
    rejectBooking,
    getBookingsByUser,
    createBooking,
    getNotificationsByUser,
    markNotificationRead
} = require("../controllers/booking.controller");

// ADMIN
router.get("/", getBookings);
router.put("/approve/:id", approveBooking);
router.put("/reject/:id", rejectBooking);

// STUDENT
router.post("/", createBooking);
router.get("/user/:user_id", getBookingsByUser);

// NOTIFICATION
router.get("/notifications/:user_id", getNotificationsByUser);
router.put("/notifications/:id/read", markNotificationRead);

module.exports = router;