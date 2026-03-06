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

function MisTurnos() {
  const [turnos, setTurnos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    cargarMisTurnos();
  }, []);

  const normalizarTurno = (t) => ({
    ...t,
    id_turno: t.id_turno ?? t.id ?? t.idTurno,
  });

  const cargarMisTurnos = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await ServicioTurnos.obtenerMisTurnos();

      const turnosNormalizados = data
        .map(normalizarTurno)
        .sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

      setTurnos(turnosNormalizados);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar tus turnos");
      toast.error("Error al cargar tus turnos");
    } finally {
      setLoading(false);
    }
  };

  const cancelarTurno = async (turnoId) => {
    if (!turnoId) {
      toast.error("Error: turno sin id");
      return;
    }

    if (!window.confirm("¿Seguro que querés cancelar este turno?")) return;

    try {
      await ServicioTurnos.cancelar(turnoId);
      toast.success("Turno cancelado");
      cargarMisTurnos();
    } catch (err) {
      console.error(err);
      toast.error(
        err?.response?.data?.message || "Error al cancelar turno"
      );
    }
  };

  return (
    <>
      <NavbarCliente />

      <div className="min-h-screen bg-gray-100 pt-24 px-6 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Mis Turnos
              </h1>
              <p className="text-gray-500 mt-1">
                Administra tus citas reservadas
              </p>
            </div>

            <div className="bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium">
              {turnos.length} {turnos.length === 1 ? "turno" : "turnos"}
            </div>
          </div>

          {loading ? (
            <EstadoCarga />
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : turnos.length === 0 ? (
            <EstadoVacio />
          ) : (
            <div className="grid md:grid-cols-2 gap-6 max-h-[650px] overflow-y-auto pr-2">
              {turnos.map((turno, index) => (
                <TurnoCard
                  key={`turno-${turno.id_turno ?? index}`}
                  turno={turno}
                  onCancelar={cancelarTurno}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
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
      <p className="text-gray-600">No tenés turnos asignados.</p>
    </div>
  );
}

function TurnoCard({ turno, onCancelar }) {
  const idSeguro = turno.id_turno;
  const isCancelado = turno.estado === "CANCELADO";

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start mb-3">
        <h2 className="text-lg font-semibold text-gray-900">
          {turno.servicio || "Turno"}
        </h2>
        <EstadoBadge estado={turno.estado} />
      </div>

      <p className="text-gray-500 mb-4">
        📅 {formatearFecha(turno.fecha)}
      </p>

      <div className="space-y-2 text-sm text-gray-700 mb-6">
        <p>🕒 {formatearHora(turno.hora)}</p>
        <p>👨‍⚕️ {turno.profesional || "A confirmar"}</p>
        <p>📋 {turno.servicio || "—"}</p>
      </div>

      {!isCancelado && (
        <button
          onClick={() => onCancelar(idSeguro)}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium transition"
        >
          ✕ Cancelar Turno
        </button>
      )}
    </div>
  );
}

function EstadoBadge({ estado }) {
  if (estado === "CONFIRMADO")
    return <Badge texto="Confirmado" color="green" />;
  if (estado === "PENDIENTE")
    return <Badge texto="Pendiente" color="orange" />;
  if (estado === "CANCELADO")
    return <Badge texto="Cancelado" color="red" />;
  return null;
}

function Badge({ texto, color }) {
  const colors = {
    green: "bg-green-100 text-green-600",
    orange: "bg-orange-100 text-orange-600",
    red: "bg-red-100 text-red-600",
  };

  return (
    <span
      className={`text-xs px-3 py-1 rounded-full font-medium ${colors[color]}`}
    >
      {texto}
    </span>
  );
}

export default MisTurnos;