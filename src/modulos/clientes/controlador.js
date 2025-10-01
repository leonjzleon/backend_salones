const db = require("../../DB/mysql");

const TABLA = "clientes";

function todos() {
  return db.todos(TABLA);
}

function uno(id) {
    return db.uno(TABLA, id);
}

function eliminar(data) {
  return db.eliminar(TABLA, data);
}

function agregar(data) {
  return db.agregar(TABLA, data);
}

module.exports = {
  todos,
  uno,
  eliminar, 
  agregar
};
