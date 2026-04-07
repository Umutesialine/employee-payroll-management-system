const express = require("express");
const cors = require("cors");
const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const dashboardRoutes = require("./routes/dashboardRoutes");

const app =express();
app.use(express.json());
app.use(cors());
app.use('/api',authRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use(cors());


app.listen(5000,()=>console.log('server is running on port 5000'));