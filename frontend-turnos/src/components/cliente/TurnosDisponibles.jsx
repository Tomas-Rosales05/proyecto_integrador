import { useEffect, useState } from "react";
import NavbarCliente from "../navbar/NavbarCliente";
import { ServicioTurnos } from "./ServicioTurnos";
import { toast } from "react-toastify";

function formatearFecha(fechaISO) {
  if (!fechaISO) return "-";
  const fecha = new Date(fechaISO);
  return fecha.toLocaleDateString("es-AR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatearHora(hora) {
  if (!hora) return "-";
  return hora.slice(0, 5);
}

function TurnosDisponibles() {
  const [turnos, setTurnos] = useState([]);
  const [servicioFiltro, setServicioFiltro] = useState("TODOS");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    cargarTurnos();
  }, []);

  const cargarTurnos = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await ServicioTurnos.obtenerDisponibles();

      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);

      const futuros = data.filter((t) => {
        const fechaTurno = new Date(t.fecha);
        return fechaTurno >= hoy;
      });

      setTurnos(futuros);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar los turnos.");
      toast.error("Error al cargar turnos");
    } finally {
      setLoading(false);
    }
  };

  const reservarTurno = async (id_turno, tipo_turno) => {
    try {
      await ServicioTurnos.reservar(id_turno, tipo_turno);
      toast.success("Turno reservado correctamente");
      cargarTurnos();
    } catch (error) {
      if (error.response) {
        toast.warning(error.response.data?.message || "No se pudo reservar");
        return;
      }
      console.error("Error inesperado:", error);
      toast.error("Error al reservar turno");
    }
  };

  const serviciosUnicos = ["TODOS", ...new Set(turnos.map((t) => t.servicio))];

  const turnosFiltrados =
    servicioFiltro === "TODOS"
      ? turnos
      : turnos.filter((t) => t.servicio === servicioFiltro);

  return (
    <>
      <NavbarCliente />

      <div className="min-h-screen bg-gray-100 pt-24 px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Turnos Disponibles
              </h1>
              <p className="text-gray-500 mt-1">
                Selecciona y reserva tu turno preferido
              </p>
            </div>
            <div className="bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium">
              {turnosFiltrados.length} disponibles
            </div>
          </div>

          <FiltroServicio
            servicioFiltro={servicioFiltro}
            setServicioFiltro={setServicioFiltro}
            servicios={serviciosUnicos}
          />

          {loading ? (
            <EstadoCarga />
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : turnosFiltrados.length === 0 ? (
            <EstadoVacio />
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {turnosFiltrados.map((turno) => (
                <TurnoCard
                  key={turno.id_turno || turno.id}
                  turno={turno}
                  onReservar={reservarTurno}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function FiltroServicio({ servicioFiltro, setServicioFiltro, servicios }) {
  return (
    <div className="mb-8">
      <label className="mr-3 font-medium text-gray-700">
        Filtrar por servicio:
      </label>

      <select
        value={servicioFiltro}
        onChange={(e) => setServicioFiltro(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 bg-white"
      >
        {servicios.map((servicio, index) => (
          <option key={index} value={servicio}>
            {servicio === "TODOS" ? "Todos los servicios" : servicio}
          </option>
        ))}
      </select>
    </div>
  );
}

function EstadoCarga() {
  return (
    <div className="text-center text-gray-500 py-10">
      Cargando turnos...
    </div>
  );
}

function EstadoVacio() {
  return (
    <div className="bg-white p-6 rounded-xl shadow text-center">
      <p className="text-gray-600">No hay turnos disponibles.</p>
    </div>
  );
}

function TurnoCard({ turno, onReservar }) {
  const esDisponible = turno.estado === "DISPONIBLE";
  const idTurno = turno.id_turno || turno.id;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start mb-4">
        <h2 className="font-semibold text-lg text-gray-900">
          {turno.servicio}
        </h2>

        <div className="flex gap-2">
          {turno.tipo_turno === "SOBRETURNO" && (
            <span className="text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-medium">
              Sobreturno
            </span>
          )}
          <span
            className={`text-xs px-3 py-1 rounded-full font-medium ${
              esDisponible
                ? "bg-green-100 text-green-600"
                : turno.estado === "PENDIENTE"
                ? "bg-orange-100 text-orange-600"
                : "bg-red-100 text-red-600"
            }`}
          >
            {turno.estado}
          </span>
        </div>
      </div>

      <p className="text-gray-500 mb-4">
        📅 {formatearFecha(turno.fecha)}
      </p>

      <div className="space-y-2 text-sm text-gray-700 mb-6">
        <p>🕒 {formatearHora(turno.hora)}</p>
        <p>👨‍⚕️ {turno.profesional || "A confirmar"}</p>
        <p>📋 {turno.servicio}</p>
      </div>

      <button
        disabled={!esDisponible}
        onClick={() => onReservar(idTurno, turno.tipo_turno)}
        className={`w-full py-3 rounded-lg font-medium transition ${
          esDisponible
            ? "bg-black text-white hover:bg-gray-900"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
      >
        {esDisponible ? "Reservar Turno" : "No disponible"}
      </button>
    </div>
  );
}

export default TurnosDisponibles;