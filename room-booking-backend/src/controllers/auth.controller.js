const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/**
 * ĐĂNG KÝ
 */
const register = async (req, res) => {
    try {
        const {
            email,
            fullname,
            user_id,
            course,
            password,
            role,
            faculty,
            phone
        } = req.body;

        // Kiểm tra dữ liệu bắt buộc
        if (
            !email ||
            !fullname ||
            !user_id ||
            !password ||
            !role
        ) {
            return res.status(400).json({
                message: "Vui lòng nhập đầy đủ thông tin"
            });
        }

        // Không cho tự tạo Admin
        if (role === "admin") {
            return res.status(403).json({
                message: "Không được tự đăng ký tài khoản Admin"
            });
        }

        // Kiểm tra mã sinh viên
        if (role === "student") {
            const studentPattern = /^4651050\d{3}$/;

            if (!studentPattern.test(user_id)) {
                return res.status(400).json({
                    message: "Mã sinh viên phải có dạng 4651050xxx"
                });
            }
        }

        // Kiểm tra mã giảng viên
        if (role === "teacher") {
            const teacherPattern = /^(TS|ThS)\d{3}$/;

            if (!teacherPattern.test(user_id)) {
                return res.status(400).json({
                    message: "Mã giảng viên phải có dạng TSxxx hoặc ThSxxx"
                });
            }
        }

        // Kiểm tra email hoặc user_id đã tồn tại
        const checkSql = `
            SELECT *
            FROM users
            WHERE email = ?
            OR user_id = ?
        `;

        db.query(checkSql, [email, user_id], async (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            if (result.length > 0) {
                return res.status(400).json({
                    message: "Email hoặc mã người dùng đã tồn tại"
                });
            }

            // Mã hóa mật khẩu
            const hashedPassword = await bcrypt.hash(password, 10);

            // Thêm user
            const insertSql = `
                INSERT INTO users
                (
                    email,
                    fullname,
                    user_id,
                    course,
                    password,
                    role,
                    faculty,
                    phone,
                    status
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'active')
            `;

            db.query(
                insertSql,
                [
                    email,
                    fullname,
                    user_id,
                    course,
                    hashedPassword,
                    role,
                    faculty,
                    phone
                ],
                (err) => {
                    if (err) {
                        return res.status(500).json(err);
                    }

                    return res.status(201).json({
                        message: "Đăng ký thành công"
                    });
                }
            );
        });

    } catch (error) {
        return res.status(500).json(error);
    }
};

/**
 * ĐĂNG NHẬP
 */
const login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Vui lòng nhập email và mật khẩu"
        });
    }

    const sql = `
        SELECT *
        FROM users
        WHERE email = ?
    `;

    db.query(sql, [email], async (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        // KHÔNG TỒN TẠI USER
        if (result.length === 0) {
            return res.status(404).json({
                message: "Tài khoản không tồn tại"
            });
        }

        const user = result[0];

        // 🔥 CHECK TRẠNG THÁI TÀI KHOẢN
        if (user.status !== "active") {
            return res.status(403).json({
                message: "Tài khoản đã bị khóa"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Sai mật khẩu"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        return res.status(200).json({
            message: "Đăng nhập thành công",
            token,
            user: {
                id: user.id,
                fullname: user.fullname,
                email: user.email,
                user_id: user.user_id,
                role: user.role,
                faculty: user.faculty,
                phone: user.phone,
                status: user.status
            }
        });
    });
};

module.exports = {
    register,
    login
};