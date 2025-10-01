const express = require("express");

const respuesta = require("../../red/respuestas");
const controlador = require("./PersonaControlador");
const router = express.Router();

router.get("/", obtenerPersonas);
router.get("/:id",obtenerPersona );
router.get("/:numid/:codtipoid",obtenerPersonaNumTipo );
router.put("/",eliminarPersona );
router.post("/",agregarPersona );

 async function obtenerPersona(req, res, next) {
  try {
    const items = await controlador.obtenerPersona(req.params.id);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");

}

async function obtenerPersonaNumTipo(req, res, next) {
  try {
    const items = await controlador.obtenerPersonaNumTipo(req.params.numid,req.params.codtipoid );
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");

}

async function obtenerPersonas(req, res, next) {
  try {
    const items = await controlador.obtenerPersonas();
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}

async function eliminarPersona(req, res,next) {
  console.log(req.body)
  try {
    await controlador.eliminarPersona(req.body);
    respuesta.success(req, res, "item eliminado satisfactoriamente", 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}


async function agregarPersona(req, res,next) {
  
  try {
    const items= await controlador.agregarPersona(req.body);
    if (req.body.id==0 || req.body.id==null){
      mensaje="Item guardado con exito"
    }else{
      mensaje="Item actualizado con exito"
    }
    respuesta.success(req, res, mensaje, 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}





module.exports = router;
