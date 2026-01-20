const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/furnitureController');
const allow = require('../middleware/authMiddleware');

router.post(
  '/',
  allow('Lab Technician', 'Lab Incharge'),
  ctrl.createFurniture
);

router.get(
  '/',
  allow('Lab Technician', 'Lab Incharge', 'HOD'),
  ctrl.getFurniture
);

module.exports = router;
