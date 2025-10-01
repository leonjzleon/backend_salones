const express = require("express");

//const require = require("../usuarios/seguridad");

const respuesta = require("../../red/respuestas");
const controlador = require("./SalonControlador");
const router = express.Router();

router.get("/", obtenerSalones);
router.get("/:id", obtenerSalon);
router.get("/saloncodigo/:codigo", obtenerSalonCodigo);
router.put("/",  eliminarSalon);
router.post("/", agregarSalon);

async function obtenerSalon(req, res, next) {
  try {
    const items = await controlador.obtenerSalon(req.params.id);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");
}
async function obtenerSalonCodigo(req, res, next) {
  try {
    const items = await controlador.obtenerSalonCodigo(req.params.codigo);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");
}
async function obtenerSalones(req, res, next) {
  try {
    const items = await controlador.obtenerSalones();
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}

async function eliminarSalon(req, res, next) {
  console.log(req.body);
  try {
    await controlador.eliminarSalon(req.body);
    respuesta.success(req, res, "item eliminado satisfactoriamente", 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}

async function agregarSalon(req, res, next) {
  try {
    const items = await controlador.agregarSalon(req.body);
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

module.exports = router;
