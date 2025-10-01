const express = require("express");

const respuesta = require("../../red/respuestas");
const controlador = require("./ProfesorControlador");
const router = express.Router();

router.get("/", obtenerProfesores);
router.get("/:id",obtenerProfesor );
router.get("/codigoProfesor/:codigo",obtenerProfesorCodigo );
router.get("/idPersona/:idPersona",obtenerProfesorPersona );
router.put("/",eliminarProfesor );
router.post("/",agregarProfesor );

async function obtenerProfesorCodigo(req, res, next) {
  try {
    const items = await controlador.obtenerProfesorCodigo(req.params.codigo);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
}

async function obtenerProfesorPersona(req, res, next) {
  console.log(req.params.idPersona)
  try {
    const items = await controlador.obtenerProfesorPersona(req.params.idPersona);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
}

 async function obtenerProfesor(req, res, next) {
  try {
    const items = await controlador.obtenerProfesor(req.params.id);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");

}
async function obtenerProfesores(req, res, next) {
  try {
    const items = await controlador.obtenerProfesores();
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}

async function eliminarProfesor(req, res,next) {
  console.log(req.body)
  try {
    await controlador.eliminarProfesor(req.body);
    respuesta.success(req, res, "item eliminado satisfactoriamente", 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}


async function agregarProfesor(req, res,next) {
  try {
    const items= await controlador.agregarProfesor(req.body);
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
