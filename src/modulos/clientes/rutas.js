const express = require("express");

const respuesta = require("../../red/respuestas");
const controlador = require("./controlador");
const router = express.Router();

router.get("/", todos);
router.get("/:id",uno );
router.put("/",eliminar );
router.post("/",agregar );

 async function uno(req, res, next) {
  try {
    const items = await controlador.uno(req.params.id);
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
  //res.send("client ok");

}
async function todos(req, res, next) {
  try {
    const items = await controlador.todos();
    respuesta.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}

async function eliminar(req, res,next) {
  console.log(req.body)
  try {
    await controlador.eliminar(req.body);
    respuesta.success(req, res, "item eliminado satisfactoriamente", 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}


async function agregar(req, res,next) {
  console.log(req.body)
  try {
    const items= await controlador.agregar(req.body);
    if (req.body.id==0){
      mensaje="Item guardado con exito"
    }else{
      mensaje="Item acualizado con exito"
    }
    respuesta.success(req, res, mensaje, 200);
  } catch (err) {
    next(err);
  }

  //res.send("client ok");
}



module.exports = router;
