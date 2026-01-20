const db = require('./database');
const bcrypt = require('bcrypt');

/* =========================
   INSERT ROLES
========================= */
const roles = [
  'HOD',
  'Department Incharge',
  'Lab Incharge',
  'Lab Technician'
];

const insertRole = db.prepare(
  'INSERT OR IGNORE INTO roles (role_name) VALUES (?)'
);

roles.forEach(role => insertRole.run(role));

/* =========================
   INSERT DEPARTMENT
========================= */
db.prepare(`
  INSERT OR IGNORE INTO departments (id, department_name, department_code)
  VALUES (1, 'Computer Science', 'CSE')
`).run();

/* =========================
   GET ROLE ID (SAFE)
========================= */
const getRoleId = (roleName) => {
  const role = db
    .prepare('SELECT id FROM roles WHERE role_name = ?')
    .get(roleName);

  if (!role) {
    throw new Error(`Role not found: ${roleName}`);
  }

  return role.id;
};

/* =========================
   USERS TO CREATE
========================= */
const users = [
  {
    name: 'HOD CSE',
    email: 'hod@college.edu',
    role: 'HOD'
  },
  {
    name: 'Lab Incharge',
    email: 'incharge@college.edu',
    role: 'Lab Incharge'
  },
  {
    name: 'Lab Technician',
    email: 'tech@college.edu',
    role: 'Lab Technician'
  }
];

/* =========================
   INSERT USERS
========================= */
const insertUser = db.prepare(`
  INSERT OR IGNORE INTO users
  (name, email, password_hash, role_id, department_id)
  VALUES (?, ?, ?, ?, 1)
`);

const passwordHash = bcrypt.hashSync('password123', 10);

users.forEach(user => {
  insertUser.run(
    user.name,
    user.email,
    passwordHash,
    getRoleId(user.role)
  );
});

console.log('✅ Roles, department, and users seeded successfully');
