import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from "./components/auth/Login";
import Registro from "./components/auth/Registro";

import TurnosDisponibles from "./components/cliente/TurnosDisponibles";
import MisTurnos from "./components/cliente/MisTurnos";

import GestionTurnos from "./components/admin/GestionTurnos";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        <Route path="/turnos" element={<TurnosDisponibles />} />
        <Route path="/mis-turnos" element={<MisTurnos />} />

        <Route path="/admin/turnos" element={<GestionTurnos />} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />
    </>
  );
}

export default App;