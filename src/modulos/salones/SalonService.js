const conexion = require("../../DB/config");

function obtenerSalones(tabla) {
  return new Promise((resolve, reject) => {
    conexion.query(`SELECT * FROM ${tabla}`, (error, result) => {
      return error ? reject(error) : resolve(result);
    });
  });
}

function obtenerSalon(tabla, id) {
  return new Promise((resolve, reject) => {
    conexion.query(`SELECT * FROM ${tabla} where id=${id}`, (error, result) => {
      return error ? reject(error) : resolve(result);
    });
  });
}

function obtenerSalonCodigo(tabla, codigo) {
  return new Promise((resolve, reject) => {
    conexion.query(
      `SELECT * FROM ${tabla} where codigo_salon='${codigo}'`,
      (error, result) => {
        return error ? reject(error) : resolve(result);
      }
    );
  });
}

function eliminarSalon(tabla, data) {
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

function agregarSalon(tabla, data) {
  if (data && (data.id == null || data.id == 0)) {
    return insertarSalon(tabla, data);
  } else {
    return actualizarSalon(tabla, data);
  }
}

function actualizarSalon(tabla, data) {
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

function insertarSalon(tabla, data) {
  return new Promise((resolve, reject) => {
    conexion.query(`INSERT ${tabla} SET ?`, data, (error, result) => {
      return error ? reject(error) : resolve(result);
    });
  });
}

module.exports = {
  obtenerSalones,
  obtenerSalon,
  agregarSalon,
  eliminarSalon,
  obtenerSalonCodigo,
};
