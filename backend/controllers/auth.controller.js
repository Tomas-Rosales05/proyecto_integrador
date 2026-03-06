const pool = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const ROLES = {
  ADMIN: 1,
  USUARIO: 2,
};

const emailValido = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const register = async (req, res) => {
  try {
    let { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ message: "Faltan datos" });
    }

    email = email.toLowerCase().trim();

    if (!emailValido(email)) {
      return res.status(400).json({ message: "Email inválido" });
    }

    const [existe] = await pool.query(
      "SELECT id_usuario FROM Usuario WHERE email = ?",
      [email]
    );

    if (existe.length > 0) {
      return res.status(400).json({ message: "El email ya está registrado" });
    }

    const hash = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO Usuario (nombre, email, password, id_rol_fk) VALUES (?, ?, ?, ?)",
      [nombre.trim(), email, hash, ROLES.USUARIO]
    );

    return res.status(201).json({
      message: "Usuario registrado correctamente",
    });
  } catch (error) {
    console.error("Error en register:", error);
    return res.status(500).json({ message: "Error en el servidor" });
  }
};

const login = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Faltan datos" });
    }

    email = email.toLowerCase().trim();

    const [rows] = await pool.query(
      "SELECT * FROM Usuario WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return res.status(400).json({ message: "Credenciales inválidas" });
    }

    const usuario = rows[0];
    const coincide = await bcrypt.compare(password, usuario.password);

    if (!coincide) {
      return res.status(400).json({ message: "Credenciales inválidas" });
    }

    const token = jwt.sign(
      {
        id: usuario.id_usuario,
        rol: usuario.id_rol_fk,
      },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    return res.json({
      message: "Login exitoso",
      token,
      usuario: {
        id: usuario.id_usuario,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.id_rol_fk,
      },
    });
  } catch (error) {
    console.error("Error en login:", error);
    return res.status(500).json({ message: "Error en el servidor" });
  }
};

module.exports = { register, login };