const servicio = require("./FacultadService");

const TABLA = "facultad";

function obtenerFacultades() {
  return servicio.obtenerFacultades(TABLA);
}

function obtenerFacultad(id) {
    return servicio.obtenerSalon(TABLA, id);
}

function eliminarFacultad(data) {
  return servicio.eliminarFacultad(TABLA, data);
}

function agregarFacultad(data) {
  return servicio.agregarFacultad(TABLA, data);
}

module.exports = {
  obtenerFacultad,
  obtenerFacultades,
  eliminarFacultad, 
  agregarFacultad
};
