const express = require("express");

const respuesta = require("../../red/respuestas");
const controlador = require("./FacultadControlador");
const router = express.Router();

router.get("/", obtenerFacultades);
router.get("/:id",obtenerFacultad );
router.put("/",eliminarFacultad );
router.post("/",agregarFacultad );

 async function obtenerFacultad(req, res, next) {
  try {
    const items = await controlador.obtenerFacultad(req.params.id);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");

}
async function obtenerFacultades(req, res, next) {
  try {
    const items = await controlador.obtenerFacultades();
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}

async function eliminarFacultad(req, res,next) {
  console.log(req.body)
  try {
    await controlador.eliminarFacultad(req.body);
    respuesta.success(req, res, "item eliminado satisfactoriamente", 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}


async function agregarFacultad(req, res,next) {
  
  try {
    const items= await controlador.agregarFacultad(req.body);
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
