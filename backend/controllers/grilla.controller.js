const pool = require("../config/db");

const ROLES = { ADMIN: 1 };

const soloFecha = (fecha) =>
  new Date(fecha).toISOString().split("T")[0];

const crearGrilla = async (req, res) => {
  try {
    if (!req.usuario || req.usuario.rol !== ROLES.ADMIN) {
      return res.status(403).json({ message: "No tienes permisos" });
    }

    const { fecha } = req.body;

    if (!fecha) {
      return res.status(400).json({ message: "Falta la fecha" });
    }

    const fechaBase = soloFecha(fecha);

    const [existe] = await pool.query(
      "SELECT id FROM grillas WHERE DATE(fecha) = ?",
      [fechaBase]
    );

    if (existe.length > 0) {
      return res
        .status(400)
        .json({ message: "Ya existe una grilla para esa fecha" });
    }

    await pool.query("INSERT INTO grillas (fecha) VALUES (?)", [
      fechaBase,
    ]);

    return res.status(201).json({
      message: "Grilla creada correctamente",
    });
  } catch (error) {
    console.error("Error al crear grilla:", error);
    return res.status(500).json({ message: "Error en el servidor" });
  }
};

const listarHorariosDisponibles = async (req, res) => {
  try {
    const { fecha } = req.params;

    if (!fecha) {
      return res.status(400).json({ message: "Fecha requerida" });
    }

    const fechaBase = soloFecha(fecha);

    const [disponibles] = await pool.query(
      `SELECT id_turno, hora
       FROM turno
       WHERE DATE(fecha) = ?
       AND estado = 'DISPONIBLE'
       ORDER BY hora`,
      [fechaBase]
    );

    return res.json({
      fecha: fechaBase,
      disponibles,
    });
  } catch (error) {
    console.error("Error al listar disponibles:", error);
    return res.status(500).json({ message: "Error en el servidor" });
  }
};

module.exports = {
  crearGrilla,
  listarHorariosDisponibles,
};