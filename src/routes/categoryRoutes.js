const express = require('express');
const { getCategories, createCategory } = require('../controllers/categoryController');
const { authenticateToken, isAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', getCategories);
router.post('/', authenticateToken, isAdmin, createCategory);

module.exports = router;
