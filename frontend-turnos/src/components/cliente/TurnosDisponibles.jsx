import { useState } from "react";
import NavbarCliente from "../navbar/NavbarCliente";

function TurnosDisponibles() {
  const [turnos] = useState([]);
  const [servicioFiltro, setServicioFiltro] = useState("TODOS");

  const serviciosUnicos = [
    "TODOS",
    ...new Set(turnos.map(t => t.servicio))
  ];

  const turnosFiltrados =
    servicioFiltro === "TODOS"
      ? turnos
      : turnos.filter(t => t.servicio === servicioFiltro);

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

          <div className="mb-8">
            <label className="mr-3 font-medium text-gray-700">
              Filtrar por servicio:
            </label>

            <select
              value={servicioFiltro}
              onChange={(e) => setServicioFiltro(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-black"
            >
              {serviciosUnicos.map((servicio, index) => (
                <option key={index} value={servicio}>
                  {servicio === "TODOS"
                    ? "Todos los servicios"
                    : servicio}
                </option>
              ))}
            </select>
          </div>

          {turnosFiltrados.length === 0 ? (
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <p className="text-gray-600">
                No hay turnos disponibles.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {turnosFiltrados.map((turno, index) => (
                <TurnoCard
                  key={index}
                  turno={turno}
                />
              ))}
            </div>
          )}

        </div>
      </div>
    </>
  );
}

function TurnoCard({ turno }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition">

      <div className="flex justify-between items-start mb-4">
        <h2 className="font-semibold text-lg text-gray-900">
          {turno.servicio}
        </h2>

        <span className="text-xs bg-green-100 text-green-600 px-3 py-1 rounded-full font-medium">
          Disponible
        </span>
      </div>

      <p className="text-gray-500 mb-4">
        {turno.fecha}
      </p>

      <div className="space-y-2 text-sm text-gray-700 mb-6">
        <p>🕒 {turno.hora}</p>
        <p>👨‍⚕️ {turno.profesional}</p>
        <p>📋 {turno.servicio}</p>
      </div>

      <button
        className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-900 transition"
      >
        Reservar Turno
      </button>

    </div>
  );
}

export default TurnosDisponibles;
