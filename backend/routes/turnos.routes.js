const express = require("express");
const router = express.Router();
const turnoController = require("../controllers/turnos.controller");
const verificarToken = require("../middlewares/auth.middleware");

router.get("/disponibles", verificarToken, turnoController.turnosDisponibles);
router.post("/reservar", verificarToken, turnoController.reservarTurno);
router.get("/mis-turnos", verificarToken, turnoController.misTurnos);

router.get("/", verificarToken, turnoController.obtenerTodos);
router.post("/crear", verificarToken, turnoController.crearTurnoAdmin);

router.get(
  "/sobreturnos/pendientes",
  verificarToken,
  turnoController.listarSobreturnosPendientes
);

router.put(
  "/sobreturnos/:id_turno/aceptar",
  verificarToken,
  turnoController.aceptarSobreturno
);

router.put(
  "/sobreturnos/:id_turno/rechazar",
  verificarToken,
  turnoController.rechazarSobreturno
);

router.put(
  "/:id_turno/eliminar",
  verificarToken,
  turnoController.eliminarTurnoAdmin
);

router.put(
  "/:id_turno/cancelar",
  verificarToken,
  turnoController.cancelarTurno
);

module.exports = router;