const db = require('./database');

// ROLES
db.prepare(`
CREATE TABLE IF NOT EXISTS roles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  role_name TEXT UNIQUE NOT NULL
)`).run();

// DEPARTMENTS
db.prepare(`
CREATE TABLE IF NOT EXISTS departments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  department_name TEXT NOT NULL,
  department_code TEXT UNIQUE NOT NULL
)`).run();

// USERS
db.prepare(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role_id INTEGER,
  department_id INTEGER,
  is_active INTEGER DEFAULT 1,
  FOREIGN KEY (role_id) REFERENCES roles(id),
  FOREIGN KEY (department_id) REFERENCES departments(id)
)`).run();

// LABS
db.prepare(`
CREATE TABLE IF NOT EXISTS labs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lab_name TEXT NOT NULL,
  department_id INTEGER,
  lab_incharge_id INTEGER,
  FOREIGN KEY (department_id) REFERENCES departments(id),
  FOREIGN KEY (lab_incharge_id) REFERENCES users(id)
)`).run();

// ASSETS (EQUIPMENT ONLY)
db.prepare(`
CREATE TABLE IF NOT EXISTS assets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  serial_no TEXT,
  date_of_purchase DATE,
  item_name TEXT NOT NULL,
  category TEXT,
  quantity INTEGER,
  unit_value REAL,
  total_value REAL,
  vendor_name TEXT,
  bill_number TEXT,
  bill_date DATE,
  cgst REAL,
  sgst REAL,
  po_number TEXT,
  indent_number TEXT,
  indent_date DATE,
  department_id INTEGER,
  lab_id INTEGER,
  responsible_person_id INTEGER,
  remarks TEXT,
  FOREIGN KEY (department_id) REFERENCES departments(id),
  FOREIGN KEY (lab_id) REFERENCES labs(id),
  FOREIGN KEY (responsible_person_id) REFERENCES users(id)
)`).run();

// FURNITURE
db.prepare(`
CREATE TABLE IF NOT EXISTS furniture (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  serial_no TEXT,
  date_of_purchase DATE,
  item_name TEXT NOT NULL,
  condition TEXT CHECK (condition IN ('new', 'old')),
  quantity INTEGER,
  unit_value REAL,
  total_value REAL,
  vendor_name TEXT,
  bill_number TEXT,
  bill_date DATE,
  cgst REAL,
  sgst REAL,
  po_number TEXT,
  indent_number TEXT,
  indent_date DATE,
  department_id INTEGER,
  lab_id INTEGER,
  responsible_person_id INTEGER,
  remarks TEXT,
  FOREIGN KEY (department_id) REFERENCES departments(id),
  FOREIGN KEY (lab_id) REFERENCES labs(id),
  FOREIGN KEY (responsible_person_id) REFERENCES users(id)
)`).run();

// CONSUMABLES
db.prepare(`
CREATE TABLE IF NOT EXISTS consumables (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_name TEXT NOT NULL,
  category TEXT,
  unit TEXT,
  quantity REAL,
  min_threshold REAL,
  department_id INTEGER,
  lab_id INTEGER,
  responsible_person_id INTEGER,
  remarks TEXT,
  FOREIGN KEY (department_id) REFERENCES departments(id),
  FOREIGN KEY (lab_id) REFERENCES labs(id),
  FOREIGN KEY (responsible_person_id) REFERENCES users(id)
)`).run();

// TRANSACTIONS
db.prepare(`
CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_type TEXT,
  item_id INTEGER,
  action_type TEXT,
  quantity REAL,
  performed_by INTEGER,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (performed_by) REFERENCES users(id)
)`).run();

// AUDIT LOGS
db.prepare(`
CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  action TEXT,
  table_name TEXT,
  record_id INTEGER,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
)`).run();

console.log('✅ All tables created successfully');
