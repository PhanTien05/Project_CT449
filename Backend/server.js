require('dotenv').config();
const express = require('express');
const cors = require('cors');

const borrowRoutes = require('./routes/borrowRoutes');
const bookRoutes = require('./routes/bookRoutes');
const staffRoutes = require('./routes/staffRoutes');
const accountRoutes = require('./routes/accountRoutes');
const publisherRoutes = require('./routes/publisherRoutes');
const userRoutes = require('./routes/userRoutes');

const connectDB = require('./config/db');
const createRootAdmin = require('./seed/rootAccount');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/books', bookRoutes);
app.use('/api/borrows', borrowRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/account', accountRoutes);
app.use('/api/publishers', publisherRoutes);
app.use('/api/users', userRoutes);

// Route test
app.get('/', (req, res) => {
    res.send('API Thư viện Online đang chạy 🚀');
});

// Kết nối DB + tạo root admin
connectDB().then(() => {
    createRootAdmin();
});

app.use((err, req, res, next) => {
    console.error('Lỗi server:', err.stack);
    res.status(500).json({ message: 'Có lỗi xảy ra trong server', error: err.message });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server chạy tại http://localhost:${PORT}`));
