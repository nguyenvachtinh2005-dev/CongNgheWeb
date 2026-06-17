const db = require("../config/db");
const bcrypt = require("bcryptjs");
// GET USERS
const getUsers = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 15;
  const offset = (page - 1) * limit;

  const search = req.query.search || '';

  const sql = `
    SELECT * FROM users
    WHERE user_id LIKE ?
    ORDER BY id ASC
    LIMIT ? OFFSET ?
  `;

  db.query(sql, [`%${search}%`, limit, offset], (err, users) => {
    if (err) return res.status(500).json(err);

    const countSql = `
      SELECT COUNT(*) AS total FROM users
      WHERE user_id LIKE ?
    `;

    db.query(countSql, [`%${search}%`], (err, countResult) => {
      if (err) return res.status(500).json(err);

      res.json({
        users,
        currentPage: page,
        totalPages: Math.ceil(countResult[0].total / limit)
      });
    });
  });
};

// DISABLE
const disableUser = (req, res) => {
  const { id } = req.params;

  db.query(
    "UPDATE users SET status='inactive' WHERE id=?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Đã khóa tài khoản" });
    }
  );
};

// ENABLE
const enableUser = (req, res) => {
  const { id } = req.params;

  db.query(
    "UPDATE users SET status='active' WHERE id=?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Đã mở khóa tài khoản" });
    }
  );
};

// UPDATE USER
const updateUser = (req, res) => {
  const { id } = req.params;
  const {
    fullname,
    email,
    faculty,
    phone,
    role,
    course,
    user_id
  } = req.body;

  const sql = `
    UPDATE users
    SET fullname=?, email=?, faculty=?, phone=?, role=?, course=?, user_id=?
    WHERE id=?
  `;

  db.query(
    sql,
    [fullname, email, faculty, phone, role, course, user_id, id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Cập nhật tài khoản thành công" });
    }
  );
};

// DELETE 1 USER (NEW)
const deleteUser = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM users WHERE id=?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Xóa user thành công" });
    }
  );
};

// DELETE MANY USERS (EXISTING)
const deleteManyUsers = (req, res) => {
  const { ids } = req.body;

  if (!ids || ids.length === 0) {
    return res.status(400).json({ message: "Chưa chọn tài khoản" });
  }

  db.query(
    "DELETE FROM users WHERE id IN (?)",
    [ids],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Xóa nhiều user thành công" });
    }
  );
};
const updatePassword = (req, res) => {

    const { id } = req.params;

    const {
        oldPassword,
        password
    } = req.body;

    if (!password) {
        return res.status(400).json({
            message: "Password không được để trống"
        });
    }

    db.query(
        "SELECT password FROM users WHERE id=?",
        [id],
        async (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length === 0) {
                return res.status(404).json({
                    message: "Không tìm thấy tài khoản"
                });
            }

            const user = result[0];

            // Nếu có truyền mật khẩu cũ => kiểm tra
            if (oldPassword) {

                const isMatch = await bcrypt.compare(
                    oldPassword,
                    user.password
                );

                if (!isMatch) {
                    return res.status(400).json({
                        message: "Mật khẩu hiện tại không đúng"
                    });
                }
            }

            bcrypt.hash(password, 10, (err, hash) => {

                if (err) {
                    return res.status(500).json(err);
                }

                db.query(
                    "UPDATE users SET password=? WHERE id=?",
                    [hash, id],
                    (err) => {

                        if (err) {
                            return res.status(500).json(err);
                        }

                        res.json({
                            message: "Đổi mật khẩu thành công"
                        });

                    }
                );

            });

        }
    );

};
// ======================
// GET PROFILE
// ======================
const getProfile = (req, res) => {

    const { id } = req.params;

    db.query(
        `SELECT
            id,
            fullname,
            email,
            user_id,
            faculty,
            phone,
            course,
            role,
            status,
            created_at
        FROM users
        WHERE id = ?`,
        [id],
        (err, result) => {

            if (err) return res.status(500).json(err);

            if (result.length === 0) {
                return res.status(404).json({
                    message: 'Không tìm thấy người dùng'
                });
            }

            res.json(result[0]);
        }
    );
};

// ======================
// UPDATE PROFILE
// ======================
const updateProfile = (req, res) => {

    const { id } = req.params;
    const { email, phone } = req.body;

    db.query(
        `UPDATE users
         SET email = ?, phone = ?
         WHERE id = ?`,
        [email, phone, id],
        (err) => {

            if (err) return res.status(500).json(err);

            res.json({
                message: 'Cập nhật thành công'
            });
        }
    );
};

module.exports = {
  getUsers,
  updateUser,
  deleteUser,
  deleteManyUsers,
  disableUser,
  enableUser,
  updatePassword,
  getProfile,
  updateProfile
};