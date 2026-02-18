import { Link } from "react-router-dom";

function Registro() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 p-6">

      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">
          Sistema de Turnos
        </h1>
        <p className="text-gray-700 mt-2">
          Crea tu cuenta y comienza a gestionar tus citas
        </p>
      </div>


      <div className="w-full max-w-sm bg-white p-6 border border-gray-200 rounded-lg shadow-xl">
        <form>
          <h5 className="text-xl font-semibold text-gray-900 mb-6">
            Registro de Usuario
          </h5>

          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-900">
              Nombre completo
            </label>
            <input
              type="text"
              placeholder="Juan Pérez"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full px-3 py-2.5"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-900">
              Email
            </label>
            <input
              type="email"
              placeholder="ejemplo@empresa.com"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full px-3 py-2.5"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-sm font-medium text-gray-900">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full px-3 py-2.5"
              required
            />
          </div>

          <button
            type="submit"
            className="text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2.5 w-full"
          >
            Registrarse
          </button>

          <div className="text-sm font-medium text-gray-600 mt-4 text-center">
            ¿Ya tienes cuenta?{" "}
            <Link
              to="/"
              className="text-blue-600 hover:underline"
            >
              Volver al login
            </Link>
          </div>
        </form>
      </div>

    </div>
  );
}

export default Registro;
