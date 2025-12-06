const mongoose = require('mongoose');

const StaffSchema = new mongoose.Schema(
    {
        msnv: {
            type: Number,
            required: true,
            unique: true,
            validate: {
                validator: value => Number.isInteger(value) && value > 0,
                message: 'Mã nhân viên phải là số nguyên dương'
            }
        },
        hoTenNV: { type: String, required: true, trim: true },
        chucVu: { type: String, default: "Thủ thư", trim: true },
        diaChi: { type: String, trim: true },
        soDienThoai: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            match: [/^(0[0-9]{9})$/, 'Số điện thoại không hợp lệ (phải có 10 chữ số và bắt đầu bằng 0)']
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Staff', StaffSchema);
