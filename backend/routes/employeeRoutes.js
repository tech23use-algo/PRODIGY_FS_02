const express = require('express');
const router = express.Router();
const { addEmployee, getEmployees, deleteEmployee, getEmployeeById, updateEmployee } = require('../controllers/employeeController');

router.post('/', addEmployee);
router.get('/', getEmployees);
router.get('/:id', getEmployeeById);
router.delete('/:id', (req, res, next) => {
    next();
}, deleteEmployee);
router.put('/:id', updateEmployee);

module.exports = router;