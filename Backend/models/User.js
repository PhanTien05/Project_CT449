
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
    {
        hoLot: { type: String, required: true, trim: true },      // Họ lót
        ten: { type: String, required: true, trim: true },        // Tên
        ngaySinh: { type: Date, required: true },                 // Ngày sinh
        diaChi: { type: String, required: true },                 // Địa chỉ
        dienThoai: { type: String, required: true, unique: true } // Số điện thoại (unique)
    },
    {
        timestamps: true // tự động thêm createdAt, updatedAt
    }
);

module.exports = mongoose.model('User', UserSchema);
