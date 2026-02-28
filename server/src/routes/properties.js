const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');
const controller = require('../controllers/propertyController');

router.get('/', controller.getProperties);
router.get('/:id', controller.getPropertyById);

router.post('/', auth, roles('owner'), [body('title').notEmpty(), body('location').notEmpty(), body('price').isNumeric()], controller.createProperty);

router.put('/:id', auth, controller.updateProperty);
router.delete('/:id', auth, controller.deleteProperty);

router.get('/owner/me', auth, roles('owner'), controller.getOwnerProperties);

module.exports = router;
