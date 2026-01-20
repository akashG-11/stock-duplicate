const db = require('../db/database');

// ADD ASSET
exports.createAsset = (req, res) => {
  const data = req.body;

  const stmt = db.prepare(`
    INSERT INTO assets (
      serial_no, date_of_purchase, item_name, category,
      quantity, unit_value, total_value,
      vendor_name, bill_number, bill_date,
      cgst, sgst, po_number, indent_number, indent_date,
      department_id, lab_id, responsible_person_id, remarks
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    data.serial_no,
    data.date_of_purchase,
    data.item_name,
    data.category,
    data.quantity,
    data.unit_value,
    data.total_value,
    data.vendor_name,
    data.bill_number,
    data.bill_date,
    data.cgst,
    data.sgst,
    data.po_number,
    data.indent_number,
    data.indent_date,
    data.department_id,
    data.lab_id,
    data.responsible_person_id,
    data.remarks
  );

  res.json({ message: 'Asset added successfully' });
};

// GET ASSETS (LAB / DEPARTMENT)
exports.getAssets = (req, res) => {
  const { lab_id, department_id } = req.query;

  let query = 'SELECT * FROM assets WHERE 1=1';
  const params = [];

  if (lab_id) {
    query += ' AND lab_id = ?';
    params.push(lab_id);
  }

  if (department_id) {
    query += ' AND department_id = ?';
    params.push(department_id);
  }

  const assets = db.prepare(query).all(...params);
  res.json(assets);
};
