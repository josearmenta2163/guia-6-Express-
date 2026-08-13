const express = require("express");

const app = express();

app.use(express.json());

const pilotRoutes = require("./routes/pilotRoutes");
const airplaneRoutes = require("./routes/airplaneRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");

app.use("/pilotos", pilotRoutes);
app.use("/aviones", airplaneRoutes);
app.use("/asignaciones", assignmentRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});