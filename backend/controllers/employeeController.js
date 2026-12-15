
const Employee = require("../models/employee");

function getEmployeeData(body) {
    const allowedFields = [
        "employeeId",
        "name",
        "email",
        "department",
        "designation",
        "salary",
        "joiningDate",
        "status"
    ];

    const data = {};

    for (const field of allowedFields) {
        if (Object.prototype.hasOwnProperty.call(body, field)) {
            const value = body[field];

            if (
                typeof value !== "string" &&
                typeof value !== "number"
            ) {
                throw new Error(`Invalid value for ${field}`);
            }

            data[field] = value;
        }
    }

    return data;
}

// Add employee
exports.createEmployee = async (req, res) => {
    try {
        const employee = await Employee.create(
    getEmployeeData(req.body)
);

        res.status(201).json({
            success: true,
            message: "Employee added successfully",
            data: employee
        });
    } catch (error) {
        res.status(error.code === 11000 ? 409 : 
            error.name === "ValidationError" ? 400 : 500)
            .json({
                success: false,
                message: error.message
            });
    }
};

// Get all employees
exports.getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: employees.length,
            data: employees
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get single employee
exports.getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        res.status(200).json({
            success: true,
            data: employee
        });
    } catch (error) {
        res.status(error.name === "CastError" ? 400 : 500)
            .json({
                success: false,
                message: error.message
            });
    }
};

// Update employee
exports.updateEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            getEmployeeData(req.body),
            {
                new: true,
                runValidators: true
            }
        );

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Employee updated successfully",
            data: employee
        });
    } catch (error) {
        res.status(error.code === 11000 ? 409 :
            ["ValidationError", "CastError"].includes(error.name)
            ? 400 : 500).json({
                success: false,
                message: error.message
            });
    }
};

// Delete employee
exports.deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(
            req.params.id
        );

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Employee deleted successfully"
        });
    } catch (error) {
        res.status(error.name === "CastError" ? 400 : 500)
            .json({
                success: false,
                message: error.message
            });
    }
};
