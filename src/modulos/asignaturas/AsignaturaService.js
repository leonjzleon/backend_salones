const conexion = require("../../DB/config");

function obtenerAsignaturas(tabla) {
  return new Promise((resolve, reject) => {
    conexion.query(`SELECT ma.*,fa.nombre as nombrefacultad  FROM materiaacademica ma 
      left join facultad fa on fa.id=ma.id_facultad;`, (error, result) => {
      return error ? reject(error) : resolve(result);
    });
  });
}

function agregarAsignatura(tabla, data){
  if (data&&(data.id==null||data.id==0)){
      //console.log("inserto")
      return insertarAsignatura(tabla, data);
  }else{
      return actualizarAsignatura(tabla,data);
  }
}

function obtenerAsignaturaCodigo(codigo) {
  return new Promise((resolve, reject) => {
    conexion.query(`SELECT ma.*,fa.nombre as nombrefacultad  
      FROM materiaacademica ma 
      left join facultad fa on fa.id=ma.id_facultad where ma.codigo='${codigo}';`, (error, result) => {
      return error ? reject(error) : resolve(result);
    });
  });
}



function actualizarAsignatura(tabla, data){
  return new Promise((resolve,reject)=>{
      conexion.query(`UPDATE ${tabla} SET ? where id = ?`,[data,data.id], (error, result)=>{
          return error ? reject(error): resolve(result);
                      
      })
  });
}
function insertarAsignatura(tabla, data){
  return new Promise((resolve,reject)=>{
      conexion.query(`INSERT ${tabla} SET ?`,data, (error, result)=>{
          return error ? reject(error): resolve(result);
                      
      })
  });
}

function eliminarAsignatura(tabla, data) {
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

module.exports = {
  obtenerAsignaturas,
  agregarAsignatura,
  obtenerAsignaturaCodigo,
  eliminarAsignatura
};
