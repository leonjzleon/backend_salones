const servicio = require("./PersonaService");

const TABLA = "persona";

function obtenerPersonas() {
  return servicio.obtenerPersonas(TABLA);
}

function obtenerPersona(id) {
    return servicio.obtenerSalon(TABLA, id);
}

function eliminarPersona(data) {
  return servicio.eliminarPersona(TABLA, data);
}

function agregarPersona(data) {
  return servicio.agregarPersona(TABLA, data);
}
function obtenerPersonaNumTipo( num_id, cod_tipo_id){
  return servicio.obtenerPersonaNumTipo( num_id, cod_tipo_id);
}

module.exports = {
  obtenerPersona,
  obtenerPersonas,
  eliminarPersona, 
  agregarPersona, obtenerPersonaNumTipo
};
