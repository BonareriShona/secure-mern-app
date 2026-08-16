const express = require('express');
const router = express.Router();
const pastryController = require('../controllers/pastryController');
const validatePastryInput = require('../middleware/validatePastryInput');

router.get('/', pastryController.getAllPastries);
router.get('/:id', pastryController.getPastryById);
router.post('/', validatePastryInput, pastryController.addPastry);

module.exports = router;