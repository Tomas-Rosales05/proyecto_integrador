import { useState } from "react";
import NavbarAdmin from "../navbar/NavbarAdmin";

function GestionTurnos() {
  const [turnos] = useState([]);

  const totalTurnos = turnos.length;
  const disponibles = turnos.filter(t => t.estado === "DISPONIBLE").length;
  const reservados = turnos.filter(t => t.estado === "RESERVADO").length;

  return (
    <>
      <NavbarAdmin />

      <div className="min-h-screen bg-gray-100 pt-24 pb-12 px-8">
        <div className="max-w-7xl mx-auto">

          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Panel de Administración
              </h1>
              <p className="text-gray-500 mt-1">
                Gestiona todos los turnos del sistema
              </p>
            </div>

            <button className="bg-black text-white px-6 py-2.5 rounded-xl hover:bg-gray-800 transition shadow-sm">
              + Crear Turno
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <Card titulo="Total Turnos" valor={totalTurnos} />
            <Card titulo="Disponibles" valor={disponibles} color="text-green-600" />
            <Card titulo="Reservados" valor={reservados} color="text-blue-600" />
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
            <h2 className="text-lg font-semibold text-gray-900">
              Todos los Turnos
            </h2>
            <p className="text-gray-500 mb-8">
              Listado completo de turnos del sistema
            </p>

            {turnos.length === 0 ? (
              <p className="text-gray-500">No hay turnos registrados.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-gray-600 border-b">
                      <th className="py-4 text-left">Fecha</th>
                      <th>Hora</th>
                      <th>Servicio</th>
                      <th>Profesional</th>
                      <th>Estado</th>
                      <th>Usuario</th>
                      <th className="text-right">Acciones</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {turnos.map((turno, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition">
                        <td className="py-4">{turno.fecha}</td>
                        <td>{turno.hora}</td>
                        <td>{turno.servicio}</td>
                        <td>{turno.profesional}</td>
                        <td>
                          <EstadoBadge estado={turno.estado} />
                        </td>
                        <td>{turno.usuario || "-"}</td>
                        <td className="text-right">
                          <button
                            className="bg-red-500 text-white px-3 py-1.5 rounded-lg hover:bg-red-600 transition text-xs"
                          >
                            🗑
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  );
}

function Card({ titulo, valor, color = "text-gray-900" }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
      <p className="text-gray-500 text-sm">{titulo}</p>
      <h2 className={`text-3xl font-bold mt-3 ${color}`}>{valor}</h2>
    </div>
  );
}

function EstadoBadge({ estado }) {
  if (estado === "DISPONIBLE") {
    return (
      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
        Disponible
      </span>
    );
  }

  if (estado === "RESERVADO") {
    return (
      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
        Reservado
      </span>
    );
  }

  return null;
}

export default GestionTurnos;
