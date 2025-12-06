const mongoose = require('mongoose');

const PublisherSchema = new mongoose.Schema(
    {
        maNXB: {
            type: Number,
            required: true,
            unique: true,
            validate: {
                validator: value => Number.isInteger(value) && value > 0,
                message: 'Mã NXB phải là số nguyên dương'
            }
        },
        tenNXB: { type: String, required: true, trim: true },
        diaChi: { type: String, trim: true },
        dienThoai: { type: String, trim: true },
        email: {
            type: String,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Email không hợp lệ'],
            default: ''
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Publisher', PublisherSchema);
