

const express = require("express");

const {
    createEmployee,
    getEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
} = require("../controllers/employeeController");

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

const router = express.Router();

// All employee routes require login

router.use(protect);

// Admin and Viewer access

router.get("/", getEmployees);
router.get("/:id", getEmployeeById);

// Admin-only access

router.post("/", authorize("admin"), createEmployee);

router.put("/:id", authorize("admin"), updateEmployee);

router.delete("/:id", authorize("admin"), deleteEmployee);

module.exports = router;
