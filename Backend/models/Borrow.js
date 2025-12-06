const mongoose = require('mongoose');

const BorrowSchema = new mongoose.Schema(
    {
        borrowerId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            refPath: 'onModel'
        },
        onModel: {
            type: String,
            required: true,
            enum: ['User', 'Staff']
        },
        bookId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Book',
            required: true
        },
        ngayMuon: { type: Date, default: Date.now },
        ngayTra: {
            type: Date,
            validate: {
                validator: function (val) {
                    return !val || val >= this.ngayMuon;
                },
                message: 'Ngày trả phải sau hoặc bằng ngày mượn'
            }
        },
        ngayThucTra: { type: Date },
        status: {
            type: String,
            enum: ['Đang mượn', 'Đã trả', 'Trễ hạn'],
            default: 'Đang mượn'
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Borrow', BorrowSchema);
