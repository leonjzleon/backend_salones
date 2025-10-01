const conexion = require('../../DB/config');

 function obtenerFacultades(tabla){
    return new Promise((resolve,reject)=>{
        conexion.query(`SELECT * FROM ${tabla}`, (error, result)=>{
            return error ? reject(error): resolve(result);
            
        })
    });
 }

 function obtenerFacultad(tabla,id){
    return new Promise((resolve,reject)=>{
        conexion.query(`SELECT * FROM ${tabla} where id=${id}`, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }


 function eliminarFacultad(tabla, data){
    return new Promise((resolve,reject)=>{
        conexion.query(`DELETE FROM ${tabla} where id = ?`,data.id, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }

 function agregarFacultad(tabla, data){
    if (data&&(data.id==null||data.id==0)){
        //console.log("inserto")
        return insertarFacultad(tabla, data);
    }else{
        return actualizarFacultad(tabla,data);
    }
 }


 function actualizarFacultad(tabla, data){
    return new Promise((resolve,reject)=>{
        conexion.query(`UPDATE ${tabla} SET ? where id = ?`,[data,data.id], (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }

 function insertarFacultad(tabla, data){
    return new Promise((resolve,reject)=>{
        conexion.query(`INSERT ${tabla} SET ?`,data, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }

 module.exports={
    obtenerFacultades, obtenerFacultad, agregarFacultad, eliminarFacultad
 }



