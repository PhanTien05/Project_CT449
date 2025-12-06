// controllers/bookController.js
const Book = require('../models/Book');
const Borrow = require('../models/Borrow');

// Lấy tất cả sách
const getAllBooks = async (req, res) => {
    try {
        const books = await Book.find().populate('maNXB', 'tenNXB maNXB');
        res.status(200).json(books);
    } catch (error) {
        console.error("Lỗi getAllBooks:", error);
        res.status(500).json({ message: 'Đã xảy ra lỗi máy chủ' });
    }
};

// Lấy sách theo mã
const getBookByMaSach = async (req, res) => {
    try {
        const book = await Book.findOne({ maSach: Number(req.params.maSach) }).populate('maNXB');
        if (!book) return res.status(404).json({ message: 'Không tìm thấy sách theo mã' });
        res.status(200).json(book);
    } catch (error) {
        console.error("Lỗi getBookByMaSach:", error);
        res.status(500).json({ message: 'Lỗi khi lấy sách theo mã' });
    }
};

// Tạo sách mới
const createBook = async (req, res) => {
    try {
        const newBook = new Book(req.body);
        await newBook.save();
        res.status(201).json(newBook);
    } catch (error) {
        console.error("Lỗi createBook:", error);
        res.status(400).json({ message: error.message });
    }
};

// Cập nhật sách
const updateBook = async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedBook) {
            return res.status(404).json({ message: 'Không tìm thấy sách để cập nhật' });
        }
        res.status(200).json(updatedBook);
    } catch (error) {
        console.error("Lỗi updateBook:", error);
        res.status(400).json({ message: 'Không thể cập nhật sách' });
    }
};

// Xóa sách
const deleteBook = async (req, res) => {
    try {
        const activeBorrows = await Borrow.find({ bookId: req.params.id, status: 'Đang mượn' });
        if (activeBorrows.length > 0) {
            return res.status(400).json({ message: 'Không thể xóa sách này vì đang có người mượn.' });
        }

        const deletedBook = await Book.findByIdAndDelete(req.params.id);
        if (!deletedBook) {
            return res.status(404).json({ message: 'Không tìm thấy sách để xóa' });
        }
        res.status(200).json({ message: 'Sách đã được xóa thành công' });
    } catch (error) {
        console.error("Lỗi deleteBook:", error);
        res.status(500).json({ message: 'Lỗi khi xóa sách' });
    }
};

// Lấy danh sách sách đã hết
const getOutOfStockBooks = async (req, res) => {
    try {
        const outOfStockBooks = await Book.find({ soQuyen: 0 }).populate('maNXB', 'tenNXB');
        res.status(200).json(outOfStockBooks);
    } catch (error) {
        console.error("Lỗi getOutOfStockBooks:", error);
        res.status(500).json({ message: 'Lỗi khi lấy danh sách sách đã hết' });
    }
};

module.exports = {
    getAllBooks,
    getBookByMaSach,
    createBook,
    updateBook,
    deleteBook,
    getOutOfStockBooks
};
