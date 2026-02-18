import { Link, useLocation } from "react-router-dom";

function NavbarCliente() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full bg-gray-100 border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 h-16">

        <h2 className="text-lg font-semibold text-gray-800">
          Sistema de Turnos
        </h2>

        <div className="flex items-center gap-3">

          <Link
            to="/turnos"
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              isActive("/turnos")
                ? "bg-black text-white shadow-sm"
                : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            Turnos Disponibles
          </Link>

          <Link
            to="/mis-turnos"
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              isActive("/mis-turnos")
                ? "bg-black text-white shadow-sm"
                : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            Mis Turnos
          </Link>

          <Link
            to="/"
            className="px-4 py-2 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition"
          >
            Salir
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default NavbarCliente;
