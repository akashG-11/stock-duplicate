const express = require('express');
const router = express.Router();
const report = require('../controllers/reportController');
const allow = require('../middleware/authMiddleware');

// View-only access
router.get('/lab-assets', allow('Lab Incharge', 'HOD'), report.labAssetSummary);
router.get('/lab-furniture', allow('Lab Incharge', 'HOD'), report.labFurnitureSummary);
router.get('/lab-consumables', allow('Lab Incharge', 'HOD'), report.labConsumableSummary);
router.get('/department-assets', allow('HOD'), report.departmentAssetValue);
router.get('/low-stock', allow('Lab Incharge'), report.lowStockConsumables);

module.exports = router;
