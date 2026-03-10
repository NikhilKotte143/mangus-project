const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  createEmployee, searchEmployees,
  getEmployeeById, updateEmployee, deleteEmployee
} = require('../controllers/employeeController');

router.post('/', protect, createEmployee);
router.get('/search', protect, searchEmployees);
router.get('/:id', protect, getEmployeeById);
router.put('/:id', protect, updateEmployee);
router.delete('/:id', protect, deleteEmployee);

module.exports = router;