import { useEffect, useState } from "react";
import NavbarAdmin from "../navbar/NavbarAdmin";
import { ServicioTurnos } from "../cliente/ServicioTurnos";
import { toast } from "react-toastify";

function GestionTurnos() {
  const [turnos, setTurnos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mostrarModal, setMostrarModal] = useState(false);

  const [fechaInput, setFechaInput] = useState("");
  const [fechaFiltro, setFechaFiltro] = useState("");

  const [nuevoTurno, setNuevoTurno] = useState({
    fecha: "",
    hora: "",
    motivo: "",
    tipo_turno: "NORMAL",
    profesional: "",
  });

  useEffect(() => {
    cargarTurnos();
  }, []);

  const formatearFecha = (fechaISO) => {
    if (!fechaISO) return "";
    return new Date(fechaISO).toLocaleDateString("es-AR");
  };

  const formatearHora = (hora) => {
    if (!hora) return "";
    return hora.slice(0, 5);
  };

  const cargarTurnos = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await ServicioTurnos.obtenerTodos();
      setTurnos(data);
    } catch {
      setError("No se pudieron cargar los turnos.");
      toast.error("Error al cargar turnos");
    } finally {
      setLoading(false);
    }
  };

  const crearTurno = async () => {
    if (!nuevoTurno.fecha || !nuevoTurno.hora) {
      toast.warning("Completá fecha y hora");
      return;
    }

    const hoy = new Date().toISOString().split("T")[0];
    if (nuevoTurno.fecha < hoy) {
      toast.warning("No podés crear turnos en fechas pasadas");
      return;
    }

    try {
      const dataEnviar = {
        ...nuevoTurno,
        fecha: nuevoTurno.fecha,
      };

      await ServicioTurnos.crearTurnoAdmin(dataEnviar);

      toast.success("Turno creado correctamente");

      setMostrarModal(false);
      setNuevoTurno({
        fecha: "",
        hora: "",
        motivo: "",
        tipo_turno: "NORMAL",
        profesional: "",
      });

      await cargarTurnos();
    } catch (error) {
      console.error(error);
      toast.error("Error al crear turno");
    }
  };

  const aceptarSobreturno = async (turnoId) => {
    try {
      await ServicioTurnos.aceptarSobreturno(turnoId);
      toast.success("Sobreturno aceptado");
      cargarTurnos();
    } catch {
      toast.error("Error al aceptar sobreturno");
    }
  };

  const rechazarSobreturno = async (turnoId) => {
    try {
      await ServicioTurnos.rechazarSobreturno(turnoId);
      toast.info("Sobreturno rechazado");
      cargarTurnos();
    } catch {
      toast.error("Error al rechazar sobreturno");
    }
  };

  const cancelarTurno = async (turnoId) => {
    try {
      await ServicioTurnos.cancelar(turnoId);

      setTurnos((prev) =>
        prev.map((t) =>
          t.id_turno === turnoId ? { ...t, estado: "CANCELADO" } : t
        )
      );

      toast.success("Turno cancelado");
    } catch {
      toast.error("Error al cancelar turno");
    }
  };

  const eliminarTurno = async (turnoId) => {
    try {
      await ServicioTurnos.eliminarTurnoAdmin(turnoId);

      setTurnos((prev) =>
        prev.filter((t) => t.id_turno !== turnoId)
      );

      toast.success("Turno eliminado");
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar turno");
    }
  };

  const buscarPorFecha = () => {
    setFechaFiltro(fechaInput);
  };

  const limpiarFiltro = () => {
    setFechaInput("");
    setFechaFiltro("");
  };

  const turnosFiltrados = fechaFiltro
    ? turnos.filter(
        (t) =>
          new Date(t.fecha).toISOString().split("T")[0] === fechaFiltro
      )
    : turnos;

  return (
    <>
      <NavbarAdmin />

      <div className="min-h-screen bg-gray-100 pt-24 pb-12 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              Panel de Administración
            </h1>

            <button
              onClick={() => setMostrarModal(true)}
              className="bg-black text-white px-6 py-2.5 rounded-xl hover:bg-gray-800 transition shadow-sm"
            >
              + Crear Turno
            </button>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Buscar turnos por fecha
            </label>

            <div className="flex gap-2 flex-wrap">
              <input
                type="date"
                value={fechaInput}
                onChange={(e) => setFechaInput(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2"
              />

              <button
                onClick={buscarPorFecha}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Buscar
              </button>

              <button
                onClick={limpiarFiltro}
                className="bg-gray-200 px-4 py-2 rounded-lg"
              >
                Limpiar
              </button>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 max-h-[600px] overflow-y-auto">
            {loading ? (
              <p>Cargando turnos...</p>
            ) : error ? (
              <p className="text-red-500">{error}</p>
            ) : turnosFiltrados.length === 0 ? (
              <p className="text-gray-500">No hay turnos.</p>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-gray-600 border-b">
                    <th className="py-4 text-left">Fecha</th>
                    <th>Hora</th>
                    <th>Profesional</th>
                    <th>Tipo de Turno</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {turnosFiltrados.map((turno) => {
                    const estado = turno.estado;

                    return (
                      <tr key={turno.id_turno}>
                        <td className="py-3">
                          {formatearFecha(turno.fecha)}
                        </td>

                        <td>{formatearHora(turno.hora)}</td>

                        <td>{turno.profesional || "-"}</td>

                        <td>
                          <span
                            className={`px-3 py-1 rounded-full font-medium ${
                              turno.tipo_turno === "SOBRETURNO"
                                ? "bg-orange-100 text-orange-600"
                                : "bg-blue-100 text-blue-600"
                            }`}
                          >
                            {turno.tipo_turno}
                          </span>
                        </td>

                        <td>
                          <span
                            className={`px-3 py-1 rounded-full font-medium ${
                              estado === "CONFIRMADO"
                                ? "bg-green-100 text-green-600"
                                : estado === "PENDIENTE"
                                ? "bg-orange-100 text-orange-600"
                                : estado === "CANCELADO"
                                ? "bg-red-100 text-red-600"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {estado}
                          </span>
                        </td>

                        <td className="space-x-2">
                          {turno.tipo_turno === "SOBRETURNO" &&
                            estado === "PENDIENTE" && (
                              <>
                                <button
                                  onClick={() =>
                                    aceptarSobreturno(turno.id_turno)
                                  }
                                  className="bg-green-500 text-white px-3 py-1 rounded"
                                >
                                  ✓ Aceptar
                                </button>

                                <button
                                  onClick={() =>
                                    rechazarSobreturno(turno.id_turno)
                                  }
                                  className="bg-red-500 text-white px-3 py-1 rounded"
                                >
                                  ✕ Rechazar
                                </button>
                              </>
                            )}

                          {estado !== "CANCELADO" && (
                            <button
                              onClick={() => cancelarTurno(turno.id_turno)}
                              className="bg-gray-600 text-white px-3 py-1 rounded"
                            >
                              Cancelar
                            </button>
                          )}

                          <button
                            onClick={() => eliminarTurno(turno.id_turno)}
                            className="bg-red-700 text-white px-3 py-1 rounded"
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
      {mostrarModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl w-96">
            <h3 className="text-lg font-bold mb-4">Crear turno</h3>

            <input
              type="date"
              min={new Date().toISOString().split("T")[0]}
              value={nuevoTurno.fecha}
              onChange={(e) =>
                setNuevoTurno({ ...nuevoTurno, fecha: e.target.value })
              }
              className="w-full border p-2 rounded mb-3"
            />

            <input
              type="time"
              value={nuevoTurno.hora}
              onChange={(e) =>
                setNuevoTurno({ ...nuevoTurno, hora: e.target.value })
              }
              className="w-full border p-2 rounded mb-3"
            />

            <input
              type="text"
              placeholder="Motivo"
              value={nuevoTurno.motivo}
              onChange={(e) =>
                setNuevoTurno({ ...nuevoTurno, motivo: e.target.value })
              }
              className="w-full border p-2 rounded mb-3"
            />

            <input
              type="text"
              placeholder="Nombre del profesional"
              value={nuevoTurno.profesional}
              onChange={(e) =>
                setNuevoTurno({
                  ...nuevoTurno,
                  profesional: e.target.value,
                })
              }
              className="w-full border p-2 rounded mb-3"
            />

            <select
              value={nuevoTurno.tipo_turno}
              onChange={(e) =>
                setNuevoTurno({
                  ...nuevoTurno,
                  tipo_turno: e.target.value,
                })
              }
              className="w-full border p-2 rounded mb-4"
            >
              <option value="NORMAL">Normal</option>
              <option value="SOBRETURNO">Sobreturno</option>
            </select>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setMostrarModal(false)}
                className="px-4 py-2 bg-gray-200 rounded"
              >
                Cancelar
              </button>

              <button
                onClick={crearTurno}
                className="px-4 py-2 bg-black text-white rounded"
              >
                Crear
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default GestionTurnos;