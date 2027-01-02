const Employee = require('../models/Employee');

const addEmployee = async (req, res) => {
    try {
        const {
            fullName,
            email,
            phone,
            department,
            designation,
            joiningDate,
            salary,
            status
        } = req.body;

        const employee = new Employee({
            employeeId: `EMP${Date.now()}`,
            fullName,
            email,
            phone,
            department,
            designation,
            joiningDate,
            salary,
            status
        });

        const savedEmployee = await employee.save();

        res.status(201).json({
            message: 'Employee added successfully',
            employee: savedEmployee
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Employee with this email already exists'
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
};

const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();

        res.status(200).json({
            count: employees.length,
            employees
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.status(200).json({
            employee
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.status(200).json({
            message: 'Employee deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.status(200).json({
            message: 'Employee updated successfully',
            employee
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

module.exports = { addEmployee, getEmployees, getEmployeeById, deleteEmployee, updateEmployee };