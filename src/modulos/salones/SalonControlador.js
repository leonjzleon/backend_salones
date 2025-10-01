const servicio = require("./SalonService");

const TABLA = "salon";

function obtenerSalones() {
  return servicio.obtenerSalones(TABLA);
}

function obtenerSalon(id) {
    return servicio.obtenerSalon(TABLA, id);
}

function obtenerSalonCodigo(codigo) {
  return servicio.obtenerSalonCodigo(TABLA, codigo);
}

function eliminarSalon(data) {
  return servicio.eliminarSalon(TABLA, data);
}

function agregarSalon(data) {
  return servicio.agregarSalon(TABLA, data);
}

module.exports = {
  obtenerSalon,
  obtenerSalones,
  eliminarSalon, 
  obtenerSalonCodigo,
  agregarSalon
};
