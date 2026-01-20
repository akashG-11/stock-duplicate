const db = require('./database'); // 👈 DO NOT require .db file

try {
  const labName = 'Computer Science Lab';
  const departmentId = 1; // must exist

  const result = db.prepare(`
    INSERT INTO labs (lab_name, department_id)
    VALUES (?, ?)
  `).run(labName, departmentId);

  console.log('✅ Lab inserted successfully');
  console.log('🆔 Lab ID:', result.lastInsertRowid);

} catch (err) {
  console.error('❌ Failed to insert lab:', err.message);
}
