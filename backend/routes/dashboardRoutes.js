const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get dashboard stats
router.get("/", (req, res) => {
  const stats = {};

  // Total employees
  db.query("SELECT COUNT(*) AS totalEmployees FROM employee", (err, result) => {
    if (err) return res.status(500).json({ success: false, error: err });
    stats.totalEmployees = result[0].totalEmployees;

    // Total departments
    db.query("SELECT COUNT(*) AS totalDepartments FROM department", (err2, result2) => {
      if (err2) return res.status(500).json({ success: false, error: err2 });
      stats.totalDepartments = result2[0].totalDepartments;

      // Total salaries
      db.query("SELECT COUNT(*) AS totalSalaries FROM salary", (err3, result3) => {
        if (err3) return res.status(500).json({ success: false, error: err3 });
        stats.totalSalaries = result3[0].totalSalaries;

        res.json(stats);
      });
    });
  });
});

module.exports = router;