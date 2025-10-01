const servicio = require("./AsignaturaService");

const TABLA = "materiaacademica";

function obtenerAsignaturas() {
  return servicio.obtenerAsignaturas(TABLA);
}

function agregarAsignatura(data) {
  return servicio.agregarAsignatura(TABLA, data);
}

function obtenerAsignaturaCodigo(codigo){
  return servicio.obtenerAsignaturaCodigo(codigo);
}
function eliminarAsignatura(data) {
  return servicio.eliminarAsignatura(TABLA, data);
}


module.exports = {
  obtenerAsignaturas,
  agregarAsignatura,
  obtenerAsignaturaCodigo,
  eliminarAsignatura
};
