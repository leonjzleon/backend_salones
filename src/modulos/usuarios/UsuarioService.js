const conexion = require("../../DB/config");

function agregarUsuario(tabla, data) {
  if (data && (data.id == null || data.id == 0)) {
    return insertarUsuario(tabla, data);
  } else {
    return actualizarUsuario(tabla, data);
  }
}

function actualizarUsuario(tabla, data) {
  return new Promise((resolve, reject) => {
    conexion.query(
      `UPDATE ${tabla} SET ? where id = ?`,
      [data, data.id],
      (error, result) => {
        return error ? reject(error) : resolve(result);
      }
    );
  });
}

function insertarUsuario(tabla, data) {
  return new Promise((resolve, reject) => {
    conexion.query(`INSERT ${tabla} SET ?`, data, (error, result) => {
      actualizarRolUsuario();
      return error ? reject(error) : resolve(result);
    });
  });
}

function actualizarRolUsuario(){
  return new Promise((resolve, reject) => {
    conexion.query(
      `UPDATE usuario us
      INNER JOIN rol r ON r.id = us.id_rol
      SET us.rol = r.descripcion
      WHERE r.descripcion <> us.rol`,
      (error, result) => {
        return error ? reject(error) : resolve(result);
      }
    );
  });
}

function buscarUsuario(tabla, nombre_usuario) {
  return new Promise((resolve, reject) => {
    conexion.query(
      `SELECT * FROM ${tabla} where nombre_usuario= ?`,
      nombre_usuario,
      (error, result) => {
        console.log(result);
        return error ? reject(error) : resolve(result[0]);
      }
    );
  });
}

/**este metodo es para ala hora de insertar para en las opciones
 * no se pueda repetir
 */
function getAllRol(id_persona) {
  return new Promise((resolve, reject) => {
    conexion.query(
      `SELECT r.* FROM rol r where r.id not in( 
      select id_rol from usuario where id_persona=${id_persona})`,
      (error, result) => {
        console.log(result);
        return error ? reject(error) : resolve(result);
      }
    );
  });
}

function getAllRolIdPersona(id_persona) {
  return new Promise((resolve, reject) => {
    conexion.query(
      `SELECT us.*, rol.descripcion FROM usuario us 
      inner join rol rol on rol.id=us.id_rol
      where us.id_persona=${id_persona}`,
      (error, result) => {
        console.log(result);
        return error ? reject(error) : resolve(result);
      }
    );
  });
}

function eliminarUsuario(tabla, data) {
  return new Promise((resolve, reject) => {
    conexion.query(
      `DELETE FROM ${tabla} where id = ?`,
      data.id,
      (error, result) => {
        return error ? reject(error) : resolve(result);
      }
    );
  });
}

/**este metodo es para ala hora de insertar para en las opciones
 * no se pueda repetir
 */
function imprimirRol() {
  return new Promise((resolve, reject) => {
    conexion.query(
      `SELECT r.* FROM rol r`,
      (error, result) => {
        console.log(result);
        return error ? reject(error) : resolve(result);
      }
    );
  });
}

module.exports = {
  agregarUsuario,
  buscarUsuario,
  eliminarUsuario,
  getAllRol,
  getAllRolIdPersona,imprimirRol
};
