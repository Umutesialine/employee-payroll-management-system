const express = require("express");
const db = require('../config/db');
const app =express();
//add new empoloyye
app.post('/employee',(req,res)=>{
  const data = req.body;

  const sql=`  INSERT  into employee (firstName, lastName, position, address, telephone,gender,hiredDate,departmentCode) values 
  (?,?,?,?,?,?,?,?)`;

  db.query(sql,Object.values(data),(err)=>{
    if(err) return res.send(err);
    res.send("employee added");
  });
});

//department add

app.post('/department',(req,res)=>{

  const {departmentCode,departmentName,grossSalary,} =req.body;

  db.query('insert into department values(?,?,?)',[departmentCode,departmentName,grossSalary],(err)=>{
    if(err) return res.send(err);
    res.send('department added');
  }
);
});

//add salary

app.post('/salary',(req,res)=>{
   const{employyeNumber,grossSalary,totalDeduction, netSalary,month} = req.body;
   db.query(
    'insert into salary (employyeNumber,grossSalary,totalDeduction,netSalary,month) values(?,?,?,?,?)',
    [employyeNumber,grossSalary,totalDeduction, netSalary,month],
    (err)=>{
      if (err) return res.send(err);
      res.send('salary added');
        
      
    }
   );
});

//crud on salary
//select salary
app.get('/salary',(req,res)=>{
  db.query('select * from salary',(err,result)=>{
    res.send(result);
  });
});

//update salary

app.put('/salary/:id',(req,res)=>{
   const {netSalary}=req.body;
   db.query(
    'update salary set netSalary=? where salary_id=?',
    [netSalary,req.params.id],()=> res.send('updated')
   );
});

//delete salary

app.delete("/salary/:id",(req,res)=>{
  db.query("delete from salary where salary_id=?",
    [req.params.id],()=>{
      res.send('deleted');
    }
  );
});

//user login

// POST /api/login
app.post("/login", (req, res) => {
  console.log(req.body); // debug to see what frontend sends

  const { userName, password } = req.body;

  if (!userName || !password) {
    return res.status(400).send({ success: false, message: "Username and password required" });
  }

  const sql = "SELECT * FROM user WHERE userName=? AND password=?";
  db.query(sql, [userName, password], (err, result) => {
    if (err) return res.status(500).send({ success: false, message: "Database error", error: err });

    if (result.length > 0) {
      res.send({ success: true, user: result[0] });
    } else {
      res.send({ success: false, message: "Invalid credentials" });
    }
  });
});

//report
app.get("/report", (req, res) => {
  const sql = `
    SELECT 
      e.firstName,
      e.lastName,
      e.position,
      d.departmentName,
      s.netSalary
    FROM Salary s
    JOIN Employee e ON s.employyeNumber = e.employyeNumber
    JOIN Department d ON e.departmentCode = d.departmentCode
  `;

  db.query(sql, (err, result) => {
    if (err) return res.send(err);
    res.send(result);
  });
});

//get employees

// Get all employees
app.get("/employees", (req, res) => {
  const sql = "SELECT * FROM employee";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ success: false, error: err });
    res.json(result);
  });
});

// GET all departments
app.get("/departments", (req, res) => {
  const sql = "SELECT * FROM department";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).send({ success: false, message: "Database error", error: err });
    res.send(result); // send department array
  });
});
module.exports = app;



// const express = require('express');
// const db=require('../config/db');
// const { connection } = require('mongoose');
// const app= express();


// // POST endpoint to insert a new department
// app.post("/departments", (req, res) => {
//   const { department_code, department_name, sal_id } = req.body;

//   // Check if all fields are provided
//   if (!department_code || !department_name || !sal_id) {
//     return res.status(400).json({ message: "All fields are required" });
//   }

//   // First, optionally check if sal_id exists in salary table (foreign key)
//   const checkSalary = "SELECT * FROM salary WHERE sal_id = ?";
//   db.query(checkSalary, [sal_id], (err, result) => {
//     if (err) return res.status(500).json({ message: err.message });

//     if (result.length === 0) {
//       return res.status(400).json({ message: "Invalid sal_id. Salary record not found." });
//     }

//     // Insert department
//     const sql = "INSERT INTO department (department_code, department_name, sal_id) VALUES (?, ?, ?)";
//     db.query(sql, [department_code, department_name, sal_id], (err, result) => {
//       if (err) return res.status(500).json({ message: err.message });

//       res.status(201).json({ message: "Department added successfully", department_id: result.insertId });
//     });
//   });
// });

// // POST endpoint to insert a new employee
// app.post("/employees", (req, res) => {
//   const { emp_Number, first_name, last_name, position, adress, telephone, gender, hiredDate, dep_id } = req.body;

//   // Validate required fields
//   if (!emp_Number || !first_name || !last_name || !position || !adress || !telephone || !gender || !hiredDate || !dep_id) {
//     return res.status(400).json({ message: "All fields are required" });
//   }

//   // Check if dep_id exists in department table
//   const checkDep = "SELECT * FROM department WHERE dep_id = ?";
//   db.query(checkDep, [dep_id], (err, result) => {
//     if (err) return res.status(500).json({ message: err.message });

//     if (result.length === 0) {
//       return res.status(400).json({ message: "Invalid dep_id. Department not found." });
//     }

//     // Insert employee
//     const sql = `INSERT INTO employee 
//       (emp_Number, first_name, last_name, position, adress, telephone, gender, hiredDate, dep_id) 
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

//     db.query(sql, [emp_Number, first_name, last_name, position, adress, telephone, gender, hiredDate, dep_id], (err, result) => {
//       if (err) return res.status(500).json({ message: err.message });

//       res.status(201).json({ message: "Employee added successfully", emp_id: result.insertId });
//     });
//   });
// });

// // server.js (add this below your other routes)
// app.post("/salary", (req, res) => {
//   const { gross_salary, totalDeduction, netSalary, monthy } = req.body;

//   // Validate required fields
//   if (!gross_salary || !totalDeduction || !netSalary || !monthy) {
//     return res.status(400).json({ message: "All fields are required" });
//   }

//   // Insert salary record
//   const sql = `INSERT INTO salary (gross_salary, totalDeduction, netSalary, monthy) VALUES (?, ?, ?, ?)`;
//   db.query(sql, [gross_salary, totalDeduction, netSalary, monthy], (err, result) => {
//     if (err) return res.status(500).json({ message: err.message });

//     res.status(201).json({ message: "Salary added successfully", sal_id: result.insertId });
//   });
// });

// //select salary record
  
//     const [rows] = db.query(
//       "SELECT * from  salary"
//     );
//     res.json(rows);
//   if(err) {
//     res.status(500).json({ error: err.message });
//   }



// module.exports = app;

