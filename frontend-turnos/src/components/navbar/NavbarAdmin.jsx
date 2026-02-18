import { Link, useLocation } from "react-router-dom";

function NavbarAdmin() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-100 border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 h-16">

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
            🗓
          </div>
          <h2 className="text-lg font-semibold text-gray-800">
            Sistema de Turnos
          </h2>
        </div>

        <div className="flex items-center gap-3">

          <Link
            to="/admin/turnos"
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              isActive("/admin/turnos")
                ? "bg-black text-white shadow-sm"
                : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            Administración
          </Link>

          <Link
            to="/"
            className="px-4 py-2 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition"
          >
            Cerrar sesión
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default NavbarAdmin;
