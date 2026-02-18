import { useState } from "react";
import NavbarCliente from "../navbar/NavbarCliente";

function MisTurnos() {
  const [turnos] = useState([]);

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

          {turnos.length === 0 ? (
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <p className="text-gray-600">
                No tenés turnos asignados.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {turnos.map((turno, index) => (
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
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">

      <div className="flex justify-between items-start mb-3">
        <h2 className="text-lg font-semibold text-gray-900">
          {turno.servicio}
        </h2>

        <EstadoBadge estado={turno.estado} />
      </div>

      <p className="text-gray-500 mb-4">
        {turno.fecha}
      </p>

      <div className="space-y-2 text-sm text-gray-700 mb-6">
        <p>🕒 {turno.hora}</p>
        <p>👩‍⚕️ {turno.profesional}</p>
        <p>📋 {turno.servicio}</p>
      </div>

      <button
        className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium transition"
      >
        ✕ Cancelar Turno
      </button>

    </div>
  );
}

function EstadoBadge({ estado }) {
  if (estado === "PROXIMO") {
    return (
      <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-medium">
        Próximo
      </span>
    );
  }

  if (estado === "FINALIZADO") {
    return (
      <span className="text-xs bg-gray-200 text-gray-600 px-3 py-1 rounded-full font-medium">
        Finalizado
      </span>
    );
  }

  if (estado === "CANCELADO") {
    return (
      <span className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded-full font-medium">
        Cancelado
      </span>
    );
  }

  return null;
}

export default MisTurnos;
