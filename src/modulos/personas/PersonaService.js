const conexion = require('../../DB/config');

 function obtenerPersonas(tabla){
    return new Promise((resolve,reject)=>{
        conexion.query(`SELECT * FROM ${tabla}`, (error, result)=>{
            return error ? reject(error): resolve(result);
            
        })
    });
 }

 function obtenerPersona(tabla,id){
    return new Promise((resolve,reject)=>{
        conexion.query(`SELECT * FROM ${tabla} where id=${id}`, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }


 function eliminarPersona(tabla, data){
    return new Promise((resolve,reject)=>{
        conexion.query(`DELETE FROM ${tabla} where id = ?`,data.id, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }

 function agregarPersona(tabla, data){
    if (data&&(data.id==null||data.id==0)){
        //console.log("inserto")
        return insertarPersona(tabla, data);
    }else{
        return actualizarPersona(tabla,data);
    }
 }


 function actualizarPersona(tabla, data){
    return new Promise((resolve,reject)=>{
        conexion.query(`UPDATE ${tabla} SET ? where id = ?`,[data,data.id], (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }
 

 function obtenerPersonaNumTipo( num_id, cod_tipo_id){

     return new Promise((resolve,reject)=>{
       conexion.query(`SELECT * FROM persona where
         cod_tipo_id='${cod_tipo_id}' and num_id='${num_id}'`, (error, result)=>{
           return error ? reject(error): resolve(result);
                       
       })
   });
   }

 function insertarPersona(tabla, data){
    return new Promise((resolve,reject)=>{
        conexion.query(`INSERT ${tabla} SET ?`,data, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }

 module.exports={
    obtenerPersonas, obtenerPersona, agregarPersona, eliminarPersona,
    obtenerPersonaNumTipo
 }



