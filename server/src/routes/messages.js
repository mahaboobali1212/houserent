const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { fetchMessages } = require('../controllers/messageController');

router.get('/', auth, fetchMessages);

module.exports = router;
