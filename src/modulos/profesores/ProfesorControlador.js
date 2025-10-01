const servicio = require("./ProfesorService");

const TABLA = "profesor";

function obtenerProfesores() {
  return servicio.obtenerProfesores(TABLA);
}

function obtenerProfesor(id) {
    return servicio.obtenerProfesor(TABLA, id);
}

function eliminarProfesor(data) {
  return servicio.eliminarProfesor(TABLA, data);
}

function agregarProfesor(data) {
  return servicio.agregarProfesor(TABLA, data);
}

function obtenerProfesorCodigo(codigo){
  return servicio.obtenerProfesorCodigo(TABLA, codigo);

}

function obtenerProfesorPersona(id_persona){
  return servicio.obtenerProfesorPersona(TABLA,id_persona);

}

module.exports = {
  obtenerProfesor,
  obtenerProfesores,
  eliminarProfesor, 
  agregarProfesor,
  obtenerProfesorCodigo,
  obtenerProfesorPersona
};
