const servicio = require("./HorarioClasesService");

const TABLA = "horarioClases";

function obtenerHorarioSalon(codigo) {
  return servicio.obtenerHorarioSalon(codigo);
}
function obtenerHorarioSalonId(codigo, idHora) {
  return servicio.obtenerHorarioSalonId(codigo, idHora);
}
function agregarHorarioClases(data) {
  return servicio.agregarHorarioClases(TABLA, data);
}
function obtenerHorarioDetalle( id_hora, id_dia_semana, id_salon){
  return servicio.obtenerHorarioDetalle(TABLA, id_hora, id_dia_semana, id_salon);
}
function obtenerHorarioParaColores( porcentaje, id_dia_semana){
  return servicio.obtenerHorarioParaColores(TABLA, porcentaje, id_dia_semana);
}
function obtenerHorarioSalonSabado(codigo) {
  return servicio.obtenerHorarioSalonSabado(codigo);
}

function eliminarHorario(data) {
  return servicio.eliminarHorario(TABLA, data);
}

module.exports = {
  obtenerHorarioSalon,
  agregarHorarioClases,
  obtenerHorarioSalonId,
  obtenerHorarioDetalle,
  obtenerHorarioParaColores,
  obtenerHorarioSalonSabado,
  eliminarHorario
};
