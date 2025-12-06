const jwt = require("jsonwebtoken");

// ✅ Middleware xác thực token
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1]; // "Bearer <token>"
    if (!token) {
        return res.status(401).json({ message: "Không có token, từ chối truy cập" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "your_secret_key");
        req.user = decoded; // Lưu thông tin user vào request
        next();
    } catch (error) {
        return res.status(401).json({ message: "Token không hợp lệ hoặc đã hết hạn" });
    }
};

// ✅ Middleware kiểm tra quyền admin
const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        next();
    } else {
        return res.status(403).json({ message: "Chỉ admin mới có quyền thực hiện thao tác này" });
    }
};

module.exports = { verifyToken, isAdmin };
