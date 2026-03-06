require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const turnosRoutes = require("./routes/turnos.routes");
const grillaRoutes = require("./routes/grilla.routes");
const verificarToken = require("./middlewares/auth.middleware");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/turnos", turnosRoutes);
app.use("/api/grillas", grillaRoutes);

app.get("/api/protegida", verificarToken, (req, res) => {
  res.json({
    message: "Accediste a ruta protegida",
    usuario: req.usuario,
  });
});

app.get("/", (req, res) => {
  res.json({ message: "API de turnos funcionando" });
});

app.use((req, res) => {
  res.status(404).json({
    message: "Ruta no encontrada",
    path: req.originalUrl,
  });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});