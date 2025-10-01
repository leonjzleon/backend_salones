const express = require("express");

const respuesta = require("../../red/respuestas");
const controlador = require("./UsuarioControlador");
const router = express.Router();

//router.get("/", obtenerUsuarios);
router.post("/login/", buscarUsuario);
router.post("/", agregarUsuario);
router.put("/", eliminarUsuario);
router.get("/roles/:id_persona", getAllRol);
router.get("/buscarusuario/:nombreUsuario", buscarUsuarioUnico);
router.get("/rol/:id_persona", getAllRolIdPersona);
router.get("/todos/rol/all", imprimirRol);


async function imprimirRol(req, res, next) {
  try {
    const items = await controlador.imprimirRol();
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");
}

async function buscarUsuario(req, res, next) {
  try {
    const items = await controlador.buscarUsuario(
      req.body.nombre_usuario,
      req.body.contrasena
    );
    //console.log(items)
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");
}



async function buscarUsuarioUnico(req, res, next) {
  try {
    const items = await controlador.buscarUsuarioUnico(req.params.nombreUsuario);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");
}

async function agregarUsuario(req, res, next) {
  try {
    const items = await controlador.agregarUsuario(req.body);
    if (req.body.id == 0 || req.body.id == null) {
      mensaje = "Item guardado con exito";
    } else {
      mensaje = "Item actualizado con exito";
    }
    respuesta.success(req, res, mensaje, 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}

async function eliminarUsuario(req, res, next) {
  console.log(req.body);
  try {
    await controlador.eliminarUsuario(req.body);
    respuesta.success(req, res, "item eliminado satisfactoriamente", 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}

async function getAllRol(req, res, next) {
  try {
    const items = await controlador.getAllRol(req.params.id_persona);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");
}

async function getAllRolIdPersona(req, res, next) {
  try {
    const items = await controlador.getAllRolIdPersona(req.params.id_persona);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");
}





module.exports = router;
