require("dotenv").config();

const app = require("./app");
const db = require("./config/db");

// Kiểm tra kết nối MySQL
db.query("SELECT 1", (err, result) => {
    if (err) {
        console.log("❌ Kết nối CSDL thất bại");
        console.log(err);
    } else {
        console.log("✅ Kết nối CSDL thành công");
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});