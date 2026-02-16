const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');

router.post('/create', requestController.createRequest);
router.get('/:id', requestController.getRequest);
router.post('/:id/respond', requestController.respondToRequest);

module.exports = router;
