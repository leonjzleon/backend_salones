const express = require("express");

//const require = require("../usuarios/seguridad");

const respuesta = require("../../red/respuestas");
const controlador = require("./HorarioClasesControlador");
const router = express.Router();

router.get("/:codigoSalon/:idHora", obtenerHorarioSalonId);
router.get("/:codigoSalon", obtenerSalonCodigo);
router.get("/sabado/:codigoSalon/sabado", obtenerHorarioSalonSabado);
router.get("/colores/:porcentaje/:idDiaSemana", obtenerHorarioParaColores);
router.get("/:idHora/:idDiaSemana/:idSalon", obtenerHorarioDetalle);
router.post("/", agregarHorarioClases);
router.put("/", eliminarHorario);


async function obtenerSalonCodigo(req, res, next) {
  try {
    const items = await controlador.obtenerHorarioSalon(req.params.codigoSalon);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");
}

async function obtenerHorarioSalonSabado(req, res, next) {
  try {
    const items = await controlador.obtenerHorarioSalonSabado(req.params.codigoSalon);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");
}

async function obtenerHorarioParaColores(req, res, next) {
  try {
    const items = await controlador.obtenerHorarioParaColores(req.params.porcentaje, req.params.idDiaSemana);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");
}

async function obtenerHorarioDetalle(req, res, next) {
  try {
    const items = await controlador.obtenerHorarioDetalle(req.params.idHora, req.params.idDiaSemana,req.params.idSalon);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");
}



async function obtenerHorarioSalonId(req, res, next) {
  try {
    const items = await controlador.obtenerHorarioSalonId(req.params.codigoSalon, req.params.idHora);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");
}

async function agregarHorarioClases(req, res, next) {
  try {
    const items = await controlador.agregarHorarioClases(req.body);
    if (req.body.id == 0 || req.body.id == null) {
      mensaje = "Item guardado con exito";
    } else {
      mensaje = "Item actualizado con exito";
    }
    const respp = { respp: items, mensaje: mensaje, data:req.body };
    respuesta.success(req, res, respp, 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}

async function eliminarHorario(req, res,next) {
  console.log(req.body)
  try {
    await controlador.eliminarHorario(req.body);
    respuesta.success(req, res, "item eliminado satisfactoriamente", 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");
}

module.exports = router;
