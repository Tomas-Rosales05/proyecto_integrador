import api from "../../api";

const API = "/turnos";

export const ServicioTurnos = {
  async obtenerDisponibles() {
    const { data } = await api.get(`${API}/disponibles`);
    return data;
  },

  async reservar(turnoId, tipo = "NORMAL") {
    const { data } = await api.post(`${API}/reservar`, {
      id_turno: turnoId,
      tipo_turno: tipo,
    });
    return data;
  },

  async obtenerMisTurnos() {
    const { data } = await api.get(`${API}/mis-turnos`);
    return data;
  },

  async cancelar(turnoId) {
    const { data } = await api.put(`${API}/${turnoId}/cancelar`);
    return data;
  },

  async obtenerTodos() {
    const { data } = await api.get(`${API}`);
    return data;
  },

  async crearTurnoAdmin(payload) {
    const { data } = await api.post(`${API}/crear`, payload);
    return data;
  },

  async aceptarSobreturno(turnoId) {
    const { data } = await api.put(
      `${API}/sobreturnos/${turnoId}/aceptar`
    );
    return data;
  },

  async rechazarSobreturno(turnoId) {
    const { data } = await api.put(
      `${API}/sobreturnos/${turnoId}/rechazar`
    );
    return data;
  },

  async eliminarTurnoAdmin(turnoId) {
    const { data } = await api.put(
      `${API}/${turnoId}/eliminar`
    );
    return data;
  },
};