const servicio = require("./UsuarioService");
const bcrypt = require("bcrypt");
const auth = require("../../auth");
const TABLA = "usuario";

async function agregarUsuario(data) {
  if(data.contrasena){
    data.contrasena = await bcrypt.hash(data.contrasena.toString(), 5);
  }
  return servicio.agregarUsuario(TABLA, data);
}

async function buscarUsuario(nombre_usuario, contrasena) {
  const data = await servicio.buscarUsuario(TABLA, nombre_usuario);
  return await bcrypt.compare(contrasena, data.contrasena).then((resultado) => {
    if (resultado === true) {
      //generar token
      return {token: auth.asignarToken({ ...data }), data:data};
    } else {
      throw new Error("Información invalida"); 
    }
  });
}

function buscarUsuarioUnico(nombre_usuario) {
  return servicio.buscarUsuario(TABLA, nombre_usuario);
}


function eliminarUsuario(data) {
  return servicio.eliminarUsuario(TABLA, data);
}


async function getAllRol(id_persona){
  return servicio.getAllRol(id_persona);
}
async function getAllRolIdPersona(id_persona){
  return servicio.getAllRolIdPersona(id_persona);
}
async function imprimirRol(){
  return servicio.imprimirRol();
}




module.exports = {
  agregarUsuario,
  buscarUsuario,
  eliminarUsuario,
  getAllRol,buscarUsuarioUnico, getAllRolIdPersona,imprimirRol
};
