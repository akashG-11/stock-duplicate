const express = require('express');
const router = express.Router();
const assetController = require('../controllers/assetController');
const allow = require('../middleware/authMiddleware');

// Lab Technician & Lab Incharge can add
router.post(
  '/',
  allow('Lab Technician', 'Lab Incharge'),
  assetController.createAsset
);

// All roles can view
router.get(
  '/',
  allow('Lab Technician', 'Lab Incharge', 'HOD'),
  assetController.getAssets
);

module.exports = router;
