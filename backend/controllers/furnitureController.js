const db = require('../db/database');

// ADD FURNITURE
exports.createFurniture = (req, res) => {
  const d = req.body;

  db.prepare(`
    INSERT INTO furniture (
      serial_no, date_of_purchase, item_name, condition,
      quantity, unit_value, total_value,
      vendor_name, bill_number, bill_date,
      cgst, sgst, po_number, indent_number, indent_date,
      department_id, lab_id, responsible_person_id, remarks
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    d.serial_no,
    d.date_of_purchase,
    d.item_name,
    d.condition,
    d.quantity,
    d.unit_value,
    d.total_value,
    d.vendor_name,
    d.bill_number,
    d.bill_date,
    d.cgst,
    d.sgst,
    d.po_number,
    d.indent_number,
    d.indent_date,
    d.department_id,
    d.lab_id,
    d.responsible_person_id,
    d.remarks
  );

  res.json({ message: 'Furniture added successfully' });
};

// GET FURNITURE
exports.getFurniture = (req, res) => {
  const { lab_id, department_id } = req.query;

  let q = 'SELECT * FROM furniture WHERE 1=1';
  const p = [];

  if (lab_id) { q += ' AND lab_id = ?'; p.push(lab_id); }
  if (department_id) { q += ' AND department_id = ?'; p.push(department_id); }

  res.json(db.prepare(q).all(...p));
};
