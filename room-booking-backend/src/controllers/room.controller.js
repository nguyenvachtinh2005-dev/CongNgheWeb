const db = require("../config/db");

// GET ROOMS
const getRooms = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  const offset = (page - 1) * limit;
  const search = req.query.search || "";

  const sql = `
    SELECT *
    FROM rooms
    WHERE room_name LIKE ?
    ORDER BY id ASC
    LIMIT ? OFFSET ?
    `;

  db.query(
    sql,
    [`%${search}%`, limit, offset],
    (err, rooms) => {
      if (err) return res.status(500).json(err);

      db.query(
        "SELECT COUNT(*) as total FROM rooms WHERE room_name LIKE ?",
        [`%${search}%`],
        (err2, countResult) => {
          if (err2) return res.status(500).json(err2);

          res.json({
            rooms,
            total: countResult[0].total,
            currentPage: page,
            totalPages: Math.ceil(countResult[0].total / limit),
          });
        }
      );
    }
  );
};
const getAllRooms = (req, res) => {

  const sql = `
    SELECT *
    FROM rooms
    ORDER BY room_name ASC
  `;

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

};

// GET ONE ROOM
const getRoomById = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM rooms WHERE id=?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(404).json({
          message: "Room not found",
        });
      }

      res.json(result[0]);
    }
  );
};

// CREATE ROOM
const createRoom = (req, res) => {

  const {
    building,
    floor,
    room_name,
    room_type,
    capacity,
    status,
    note
  } = req.body;

  // Kiểm tra phòng đã tồn tại chưa
  db.query(
    "SELECT id FROM rooms WHERE room_name = ?",
    [room_name],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.length > 0) {
        return res.status(400).json({
          message: "Phòng đã tồn tại"
        });
      }

      db.query(
        `
        INSERT INTO rooms
        (
          building,
          floor,
          room_name,
          room_type,
          capacity,
          status,
          note
        )
        VALUES (?,?,?,?,?,?,?)
        `,
        [
          building,
          floor,
          room_name,
          room_type,
          capacity,
          status,
          note
        ],
        (err2) => {

          if (err2) {
            return res.status(500).json(err2);
          }

          res.json({
            message: "Thêm phòng thành công"
          });
        }
      );
    }
  );
};

// UPDATE ROOM
const updateRoom = (req, res) => {

  const { id } = req.params;

  const {
    room_type,
    capacity,
    status,
    note
  } = req.body;

  db.query(
    `
    UPDATE rooms
    SET
      room_type=?,
      capacity=?,
      status=?,
      note=?
    WHERE id=?
    `,
    [
      room_type,
      capacity,
      status,
      note,
      id
    ],
    (err) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: 'Cập nhật thành công'
      });
    }
  );
};

// DELETE ROOM
const deleteRoom = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM rooms WHERE id=?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Room deleted",
      });
    }
  );
};

// DELETE MULTIPLE
const deleteManyRooms = (req, res) => {
  const { ids } = req.body;

  if (!ids || ids.length === 0) {
    return res.status(400).json({
      message: "No room selected",
    });
  }

  db.query(
    "DELETE FROM rooms WHERE id IN (?)",
    [ids],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Rooms deleted",
      });
    }
  );
};

// UPDATE STATUS
const updateRoomStatus = (req, res) => {
  const { id } = req.params;
  const { status, note } = req.body;

  db.query(
    `
    UPDATE rooms
    SET status=?, note=?
    WHERE id=?
    `,
    [status, note, id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Status updated",
      });
    }
  );
};
// GET ROOMS FOR STUDENT & TEACHER
const getStudentRooms = (req, res) => {

  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  const offset = (page - 1) * limit;

  const search = req.query.search || "";
  const role = req.user?.role || req.query.role || "student";
  const building = req.query.building || "ALL";

 let whereClause = `
    WHERE room_name LIKE ?
    AND status = 'available'
`;

let params = [`%${search}%`];

// Student không được xem HT
if (role === "student") {
  whereClause += `
    AND building IN ('A1','A2','A3','A8')
  `;
}

// Filter theo building
if (building !== "ALL") {
  whereClause += ` AND building = ? `;
  params.push(building);
}

  const sql = `
    SELECT *
    FROM rooms
    ${whereClause}
    ORDER BY room_name ASC
    LIMIT ? OFFSET ?
  `;

  db.query(
    sql,
    [...params, limit, offset],
    (err, rooms) => {

      if (err) {
        return res.status(500).json(err);
      }

      const countSql = `
        SELECT COUNT(*) as total
        FROM rooms
        ${whereClause}
      `;

      db.query(
        countSql,
        params,
        (err2, countResult) => {

          if (err2) {
            return res.status(500).json(err2);
          }

          res.json({
            rooms,
            total: countResult[0].total,
            currentPage: page,
            totalPages: Math.ceil(
              countResult[0].total / limit
            )
          });

        }
      );

    }
  );

};

module.exports = {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
  deleteManyRooms,
  updateRoomStatus,
  getAllRooms,
  getStudentRooms
};