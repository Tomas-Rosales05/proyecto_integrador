import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Error en login");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", JSON.stringify(data.usuario));

      const rol = Number(data.usuario.rol);

      toast.success("Bienvenido");

      if (rol === 1) {
        navigate("/admin/turnos");
      } else {
        navigate("/turnos");
      }
    } catch (err) {
      console.error("Error login:", err);
      toast.error("Error de conexión al servidor");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 p-6">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">
          Sistema de Turnos
        </h1>
        <p className="text-gray-600 mt-2">
          Gestiona tus citas de forma simple
        </p>
      </div>

      <div className="w-full max-w-sm bg-white p-6 border border-gray-200 rounded-lg shadow-sm">
        <form onSubmit={handleSubmit}>
          <h5 className="text-xl font-semibold text-gray-900 mb-6">
            Inicia sesión en tu cuenta
          </h5>

          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-900">
              Tu email
            </label>
            <input
              type="email"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full px-3 py-2.5"
              placeholder="ejemplo@empresa.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-sm font-medium text-gray-900">
              Tu contraseña
            </label>
            <input
              type="password"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full px-3 py-2.5"
              placeholder="•••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg text-sm px-4 py-2.5 w-full"
          >
            Ingresar
          </button>

          <div className="text-sm font-medium text-gray-600 mt-4 text-center">
            ¿No estás registrado?{" "}
            <Link to="/registro" className="text-blue-600 hover:underline">
              Crear cuenta
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;

