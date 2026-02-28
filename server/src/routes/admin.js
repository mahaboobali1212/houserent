const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');
const { getAllUsers, approveOwner, blockUser, deleteProperty, analytics } = require('../controllers/adminController');

router.use(auth, roles('admin'));

router.get('/users', getAllUsers);
router.put('/users/:id/approve', approveOwner);
router.put('/users/:id/block', blockUser);
router.delete('/properties/:id', deleteProperty);
router.get('/analytics', analytics);

module.exports = router;
