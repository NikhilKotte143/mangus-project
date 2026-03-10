const db = require('../config/db');

// CREATE
exports.createEmployee = async (req, res) => {
  const { first_name, last_name, email, mobile_no, date_of_birth,
          gender, address, country, city, other_city, skills } = req.body;
  try {
    const [result] = await db.query(
      `INSERT INTO employees (first_name, last_name, email, mobile_no,
        date_of_birth, gender, address, country, city, other_city, skills)
       VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
      [first_name, last_name, email, mobile_no, date_of_birth,
       gender, address, country, city, other_city, JSON.stringify(skills || [])]
    );
    res.status(201).json({ message: 'Employee created', id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// READ / SEARCH with pagination
exports.searchEmployees = async (req, res) => {
  const { name = '', mobile_no = '', page = 1, limit = 10 } = req.query;
  const offset = (page - 1) * limit;
  try {
    const searchName = `%${name}%`;
    const searchMobile = `%${mobile_no}%`;
    const [rows] = await db.query(
      `SELECT * FROM employees
       WHERE CONCAT(first_name,' ',last_name) LIKE ?
         AND mobile_no LIKE ?
       ORDER BY id DESC LIMIT ? OFFSET ?`,
      [searchName, searchMobile, parseInt(limit), parseInt(offset)]
    );
    const [[{ total }]] = await db.query(
      `SELECT COUNT(*) as total FROM employees
       WHERE CONCAT(first_name,' ',last_name) LIKE ?
         AND mobile_no LIKE ?`,
      [searchName, searchMobile]
    );
    res.json({ data: rows, total, page: parseInt(page),
               totalPages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET BY ID
exports.getEmployeeById = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM employees WHERE id = ?', [req.params.id]);
    if (rows.length === 0)
      return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
exports.updateEmployee = async (req, res) => {
  const { first_name, last_name, email, mobile_no, date_of_birth,
          gender, address, country, city, other_city, skills } = req.body;
  try {
    await db.query(
      `UPDATE employees SET first_name=?, last_name=?, email=?, mobile_no=?,
        date_of_birth=?, gender=?, address=?, country=?,
        city=?, other_city=?, skills=? WHERE id=?`,
      [first_name, last_name, email, mobile_no, date_of_birth,
       gender, address, country, city, other_city,
       JSON.stringify(skills || []), req.params.id]
    );
    res.json({ message: 'Employee updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
exports.deleteEmployee = async (req, res) => {
  try {
    await db.query('DELETE FROM employees WHERE id = ?', [req.params.id]);
    res.json({ message: 'Employee deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};