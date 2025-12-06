const express = require('express');
const { createBorrow, getBorrowHistoryByUser, getAllBorrows, markAsReturned, deleteBorrow } = require('../controllers/borrowController');

const router = express.Router();

router.post('/', createBorrow);
router.get('/me/:userId', getBorrowHistoryByUser);
router.get('/', getAllBorrows);
router.put('/:id/return', markAsReturned);  // ✅ Route trả sách
router.delete('/:id', deleteBorrow);

module.exports = router;
