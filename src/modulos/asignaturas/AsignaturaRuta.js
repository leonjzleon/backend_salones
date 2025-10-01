const express = require("express");

//const require = require("../usuarios/seguridad");

const respuesta = require("../../red/respuestas");
const controlador = require("./AsignaturaControlador");
const router = express.Router();

router.get("/", obtenerAsignaturas);
router.get("/:codigo", obtenerAsignaturaCodigo);
router.post("/", agregarAsignatura);
router.put("/", eliminarAsignatura);




async function obtenerAsignaturas(req, res, next) {
    try {
      const items = await controlador.obtenerAsignaturas();
      respuesta.success(req, res, items, 200);
    } catch (err) {
      next(err);
    }
  
    //res.send("client ok");
  }

  async function agregarAsignatura(req, res,next) {
  
    try {
      const items= await controlador.agregarAsignatura(req.body);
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

  async function obtenerAsignaturaCodigo(req, res, next) {
    try {
      const items = await controlador.obtenerAsignaturaCodigo(req.params.codigo);
      respuesta.success(req, res, items, 200);
    } catch (err) {
      next(err);
    }
    //res.send("client ok");
  }

  async function eliminarAsignatura(req, res, next) {
    console.log(req.body);
    try {
      await controlador.eliminarAsignatura(req.body);
      respuesta.success(req, res, "item eliminado satisfactoriamente", 200);
    } catch (err) {
      next(err);
    }
  
    //res.send("client ok");
  }
  
  

  module.exports = router;
