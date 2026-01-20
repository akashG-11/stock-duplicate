const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/consumableController');
const allow = require('../middleware/authMiddleware');

router.post(
  '/',
  allow('Lab Technician', 'Lab Incharge'),
  ctrl.createConsumable
);

router.get(
  '/',
  allow('Lab Technician', 'Lab Incharge', 'HOD'),
  ctrl.getConsumables
);

module.exports = router;
