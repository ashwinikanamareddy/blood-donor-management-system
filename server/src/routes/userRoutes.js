const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/:id', userController.getUser);
router.put('/:id', userController.updateUser);
router.post('/donor/availability', userController.toggleAvailability);
router.post('/donor/location', userController.updateLocation);

module.exports = router;
