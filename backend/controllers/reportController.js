const db = require('../db/database');

/**
 * 1. LAB-WISE ASSET SUMMARY
 */
exports.labAssetSummary = (req, res) => {
  const data = db.prepare(`
    SELECT 
      labs.lab_name,
      COUNT(assets.id) AS total_items,
      SUM(assets.quantity) AS total_quantity,
      SUM(assets.total_value) AS total_value
    FROM assets
    JOIN labs ON assets.lab_id = labs.id
    GROUP BY labs.id
  `).all();

  res.json(data);
};

/**
 * 2. LAB-WISE FURNITURE SUMMARY
 */
exports.labFurnitureSummary = (req, res) => {
  const data = db.prepare(`
    SELECT 
      labs.lab_name,
      SUM(furniture.quantity) AS total_quantity,
      SUM(furniture.total_value) AS total_value
    FROM furniture
    JOIN labs ON furniture.lab_id = labs.id
    GROUP BY labs.id
  `).all();

  res.json(data);
};

/**
 * 3. LAB-WISE CONSUMABLE SUMMARY
 */
exports.labConsumableSummary = (req, res) => {
  const data = db.prepare(`
    SELECT 
      labs.lab_name,
      consumables.item_name,
      consumables.quantity,
      consumables.unit
    FROM consumables
    JOIN labs ON consumables.lab_id = labs.id
    ORDER BY labs.lab_name
  `).all();

  res.json(data);
};

/**
 * 4. DEPARTMENT TOTAL ASSET VALUE
 */
exports.departmentAssetValue = (req, res) => {
  const data = db.prepare(`
    SELECT 
      departments.department_name,
      SUM(assets.total_value) AS total_asset_value
    FROM assets
    JOIN departments ON assets.department_id = departments.id
    GROUP BY departments.id
  `).all();

  res.json(data);
};

/**
 * 5. LOW STOCK ALERT
 */
exports.lowStockConsumables = (req, res) => {
  const data = db.prepare(`
    SELECT 
      item_name,
      quantity,
      min_threshold,
      lab_id
    FROM consumables
    WHERE quantity <= min_threshold
  `).all();

  res.json(data);
};
