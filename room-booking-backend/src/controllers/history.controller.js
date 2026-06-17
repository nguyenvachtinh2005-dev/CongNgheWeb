const db = require("../config/db");

const getHistory = (req, res) => {

    const sql = `
        SELECT
            b.*,
            u.fullname,
            u.role,
            r.room_name
        FROM bookings b
        JOIN users u ON b.user_id = u.id
        JOIN rooms r ON b.room_id = r.id
        ORDER BY b.created_at DESC
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
};

module.exports = {
    getHistory
};