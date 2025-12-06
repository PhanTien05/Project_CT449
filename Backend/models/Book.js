const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema(
    {
        maSach: {
            type: Number,
            unique: true,
            required: true,
            validate: {
                validator: value => Number.isInteger(value) && value > 0,
                message: 'Mã sách phải là số nguyên dương'
            }
        },
        tenSach: { type: String, required: true, trim: true },
        donGia: { type: Number, min: 0, default: 0 },
        soQuyen: { type: Number, default: 1, min: 0 },
        namXuatBan: { type: Number, min: 1000, max: new Date().getFullYear() },
        tacGia: { type: String, required: true, trim: true },
        maNXB: { type: mongoose.Schema.Types.ObjectId, ref: 'Publisher', required: true },
        hinhAnh: { type: String, default: '' }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Book', BookSchema);
