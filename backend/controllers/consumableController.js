const db = require('../db/database');

// ADD CONSUMABLE
exports.createConsumable = (req, res) => {
  const d = req.body;

  db.prepare(`
    INSERT INTO consumables (
      item_name, category, unit, quantity, min_threshold,
      department_id, lab_id, responsible_person_id, remarks
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    d.item_name,
    d.category,
    d.unit,
    d.quantity,
    d.min_threshold,
    d.department_id,
    d.lab_id,
    d.responsible_person_id,
    d.remarks
  );

  res.json({ message: 'Consumable added successfully' });
};

// GET CONSUMABLES
exports.getConsumables = (req, res) => {
  const { lab_id, department_id } = req.query;

  let q = 'SELECT * FROM consumables WHERE 1=1';
  const p = [];

  if (lab_id) { q += ' AND lab_id = ?'; p.push(lab_id); }
  if (department_id) { q += ' AND department_id = ?'; p.push(department_id); }

  res.json(db.prepare(q).all(...p));
};
