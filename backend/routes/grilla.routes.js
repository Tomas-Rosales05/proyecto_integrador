const express = require("express");
const router = express.Router();
const { crearGrilla, listarHorariosDisponibles } = require("../controllers/grilla.controller");
const verificarToken = require("../middlewares/auth.middleware");

router.post("/", verificarToken, crearGrilla);
router.get("/:fecha", listarHorariosDisponibles);

module.exports = router;