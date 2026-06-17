const db = require("../config/db");

// =====================
// GET BOOKINGS (ADMIN)
// =====================
const getBookings = (req, res) => {
    const sql = `
        SELECT b.*, u.fullname, u.role, u.faculty, r.room_name
        FROM bookings b
        JOIN users u ON b.user_id = u.id
        JOIN rooms r ON b.room_id = r.id
        ORDER BY b.created_at DESC
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

// =====================
// APPROVE
// =====================
const approveBooking = (req, res) => {
    const id = req.params.id;

    db.query("SELECT user_id FROM bookings WHERE id=?", [id], (err, rows) => {
        if (err) return res.status(500).json(err);
        if (!rows.length) return res.status(404).json({ message: "Not found" });

        const user_id = rows[0].user_id;

        db.query(
            "UPDATE bookings SET status='approved', admin_note=NULL WHERE id=?",
            [id],
            (err2) => {
                if (err2) return res.status(500).json(err2);

                sendNotification(user_id,
                    "Yêu cầu mượn phòng đã được duyệt",
                    "Admin đã duyệt yêu cầu"
                );

                res.json({ message: "OK" });
            }
        );
    });
};

// =====================
// REJECT
// =====================
const rejectBooking = (req, res) => {
    const id = req.params.id;
    const { admin_note } = req.body;

    db.query("SELECT user_id FROM bookings WHERE id=?", [id], (err, rows) => {
        if (err) return res.status(500).json(err);
        if (!rows.length) return res.status(404).json({ message: "Not found" });

        const user_id = rows[0].user_id;

        db.query(
            "UPDATE bookings SET status='rejected', admin_note=? WHERE id=?",
            [admin_note || "Không có lý do", id],
            (err2) => {
                if (err2) return res.status(500).json(err2);

                sendNotification(
                    user_id,
                    "Yêu cầu bị từ chối",
                    admin_note || "Không có lý do"
                );

                res.json({ message: "OK" });
            }
        );
    });
};

// =====================
// STUDENT - GET BOOKINGS
// =====================
const getBookingsByUser = (req, res) => {
    const user_id = req.params.user_id;

    const sql = `
        SELECT b.id, b.user_id, b.room_id,
               b.borrow_date AS booking_date,
               b.start_time, b.end_time,
               b.reason AS purpose,
               b.status, b.admin_note,
               b.created_at,
               r.room_name
        FROM bookings b
        JOIN rooms r ON b.room_id = r.id
        WHERE b.user_id = ?
        ORDER BY b.created_at DESC
    `;

    db.query(sql, [user_id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

// =====================
// CREATE BOOKING
// =====================
const createBooking = (req, res) => {
    const { user_id, room_id, booking_date, start_time, end_time, purpose } = req.body;

    const borrow_date = booking_date;
    const reason = purpose;

    if (!user_id || !room_id || !borrow_date || !start_time || !end_time || !reason) {
        return res.status(400).json({ message: "Thiếu dữ liệu" });
    }

    const checkSql = `
        SELECT id FROM bookings
        WHERE room_id = ?
        AND borrow_date = ?
        AND status != 'rejected'
        AND (start_time < ? AND end_time > ?)
    `;

    db.query(checkSql, [room_id, borrow_date, end_time, start_time], (err, rows) => {
        if (err) return res.status(500).json(err);

        if (rows.length > 0) {
            return res.status(409).json({ message: "Trùng lịch" });
        }

        const insertSql = `
            INSERT INTO bookings
            (user_id, room_id, borrow_date, start_time, end_time, reason, status)
            VALUES (?, ?, ?, ?, ?, ?, 'pending')
        `;

        db.query(insertSql,
            [user_id, room_id, borrow_date, start_time, end_time, reason],
            (err2, result) => {
                if (err2) return res.status(500).json(err2);

                res.status(201).json({
                    message: "OK",
                    booking_id: result.insertId
                });
            }
        );
    });
};

// =====================
// NOTIFICATIONS
// =====================
const getNotificationsByUser = (req, res) => {
    const user_id = req.params.user_id;

    db.query(
        "SELECT * FROM notifications WHERE user_id=? ORDER BY created_at DESC",
        [user_id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json(result);
        }
    );
};

const markNotificationRead = (req, res) => {
    const id = req.params.id;

    db.query(
        "UPDATE notifications SET is_read=1 WHERE id=?",
        [id],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "OK" });
        }
    );
};
// helper
function sendNotification(user_id, title, message) {
    db.query(
        "INSERT INTO notifications (user_id, title, message, type) VALUES (?,?,?,'booking')",
        [user_id, title, message],
        (err) => {
            if (err) console.log(err);
        }
    );
}

// =====================
module.exports = {
    getBookings,
    approveBooking,
    rejectBooking,
    getBookingsByUser,
    createBooking,
    getNotificationsByUser,
    markNotificationRead
};
