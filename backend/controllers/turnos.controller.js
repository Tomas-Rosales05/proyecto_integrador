const pool = require("../config/db");
const ROLES = { ADMIN: 1 };

const soloFecha = (fecha) => new Date(fecha).toISOString().split("T")[0];

const obtenerTodos = async (req, res) => {
  if (!req.usuario || req.usuario.rol !== ROLES.ADMIN)
    return res.status(403).json({ message: "No tienes permisos" });

  const [rows] = await pool.query(
    "SELECT * FROM turno WHERE estado <> 'CANCELADO' ORDER BY fecha, hora"
  );
  res.json(rows);
};

const turnosDisponibles = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT id_turno AS id, fecha, hora, motivo AS servicio, estado, tipo_turno, profesional
     FROM turno WHERE estado = 'DISPONIBLE' ORDER BY fecha, hora`
  );
  res.json(rows);
};

const reservarTurno = async (req, res) => {
  const { id_turno, tipo_turno } = req.body;
  const id_usuario = req.usuario?.id;

  if (!id_usuario)
    return res.status(401).json({ message: "Usuario no autenticado" });
  if (!id_turno)
    return res.status(400).json({ message: "Falta id_turno" });

  const [turnos] = await pool.query(
    "SELECT fecha, estado FROM turno WHERE id_turno = ?",
    [id_turno]
  );
  if (turnos.length === 0)
    return res.status(404).json({ message: "Turno no encontrado" });

  const turno = turnos[0];
  const fechaBase = soloFecha(turno.fecha);
  const hoy = soloFecha(new Date());

  if (fechaBase < hoy)
    return res
      .status(400)
      .json({ message: "No puedes reservar turnos en fechas pasadas" });

  if (turno.estado !== "DISPONIBLE" && tipo_turno !== "SOBRETURNO")
    return res
      .status(400)
      .json({ message: "El turno ya no está disponible" });

  const [existente] = await pool.query(
    `SELECT id_turno FROM turno
     WHERE id_usuario_fk = ? AND DATE(fecha) = ? AND estado IN ('CONFIRMADO','PENDIENTE')`,
    [id_usuario, fechaBase]
  );

  if (existente.length > 0)
    return res
      .status(400)
      .json({ message: "Ya tienes un turno reservado para ese día" });

  const nuevoEstado =
    tipo_turno === "SOBRETURNO" ? "PENDIENTE" : "CONFIRMADO";

  const [result] = await pool.query(
    `UPDATE turno
     SET estado = ?, id_usuario_fk = ?, tipo_turno = ?
     WHERE id_turno = ? AND estado = 'DISPONIBLE'`,
    [nuevoEstado, id_usuario, tipo_turno || "NORMAL", id_turno]
  );

  if (result.affectedRows === 0)
    return res
      .status(400)
      .json({ message: "El turno ya fue reservado por otro usuario" });

  res.json({
    message:
      nuevoEstado === "PENDIENTE"
        ? "Turno pendiente de aprobación"
        : "Turno reservado correctamente",
  });
};

const crearTurnoAdmin = async (req, res) => {
  if (!req.usuario || req.usuario.rol !== ROLES.ADMIN)
    return res.status(403).json({ message: "No tienes permisos" });

  const { fecha, hora, motivo, tipo_turno, profesional } = req.body;
  if (!fecha || !hora)
    return res.status(400).json({ message: "Faltan datos" });

  const fechaFormateada = soloFecha(fecha);
  const hoy = soloFecha(new Date());

  if (fechaFormateada < hoy)
    return res
      .status(400)
      .json({ message: "No puedes crear turnos en fechas pasadas" });

  await pool.query(
    `INSERT INTO turno (fecha, hora, motivo, estado, id_usuario_fk, tipo_turno, profesional)
     VALUES (?, ?, ?, 'DISPONIBLE', NULL, ?, ?)`,
    [
      fechaFormateada,
      hora,
      motivo || null,
      tipo_turno || "NORMAL",
      profesional || null,
    ]
  );

  res.status(201).json({ message: "Turno creado por admin" });
};

const eliminarTurnoAdmin = async (req, res) => {
  if (!req.usuario || req.usuario.rol !== ROLES.ADMIN)
    return res.status(403).json({ message: "No tienes permisos" });

  const { id_turno } = req.params;

  const [result] = await pool.query(
    "UPDATE turno SET estado = 'CANCELADO' WHERE id_turno = ?",
    [id_turno]
  );

  if (result.affectedRows === 0)
    return res.status(404).json({ message: "Turno no encontrado" });

  res.json({ message: "Turno eliminado" });
};

const misTurnos = async (req, res) => {
  const id_usuario = req.usuario?.id;
  if (!id_usuario)
    return res.status(401).json({ message: "Usuario no autenticado" });

  const [rows] = await pool.query(
    `SELECT id_turno AS id, fecha, hora, motivo AS servicio, estado, tipo_turno, profesional
     FROM turno
     WHERE id_usuario_fk = ?
     ORDER BY fecha, hora`,
    [id_usuario]
  );

  res.json(rows);
};

const listarSobreturnosPendientes = async (req, res) => {
  if (!req.usuario || req.usuario.rol !== ROLES.ADMIN)
    return res.status(403).json({ message: "No tienes permisos" });

  const [rows] = await pool.query(
    "SELECT * FROM turno WHERE estado = 'PENDIENTE' AND tipo_turno = 'SOBRETURNO' ORDER BY fecha, hora"
  );
  res.json(rows);
};

const aceptarSobreturno = async (req, res) => {
  if (!req.usuario || req.usuario.rol !== ROLES.ADMIN)
    return res.status(403).json({ message: "No tienes permisos" });

  const { id_turno } = req.params;

  await pool.query(
    "UPDATE turno SET estado = 'CONFIRMADO' WHERE id_turno = ?",
    [id_turno]
  );

  res.json({ message: "Sobreturno confirmado" });
};

const rechazarSobreturno = async (req, res) => {
  if (!req.usuario || req.usuario.rol !== ROLES.ADMIN)
    return res.status(403).json({ message: "No tienes permisos" });

  const { id_turno } = req.params;

  await pool.query(
    "UPDATE turno SET estado = 'CANCELADO' WHERE id_turno = ?",
    [id_turno]
  );

  res.json({ message: "Sobreturno rechazado" });
};

const cancelarTurno = async (req, res) => {
  const { id_turno } = req.params;

  const [result] = await pool.query(
    "UPDATE turno SET estado = 'CANCELADO' WHERE id_turno = ?",
    [id_turno]
  );

  if (result.affectedRows === 0)
    return res.status(404).json({ message: "Turno no encontrado" });

  res.json({ message: "Turno cancelado" });
};

module.exports = {
  obtenerTodos,
  turnosDisponibles,
  reservarTurno,
  misTurnos,
  listarSobreturnosPendientes,
  aceptarSobreturno,
  rechazarSobreturno,
  cancelarTurno,
  crearTurnoAdmin,
  eliminarTurnoAdmin,
};