const conexion = require('../../DB/config');

 function obtenerProfesores(tabla){
    return new Promise((resolve,reject)=>{
        conexion.query(`SELECT  pro.*, CONCAT(per.nombres,' ',per.apellidos) nombre FROM profesor pro inner join persona per on per.id=pro.id_persona`, (error, result)=>{
            return error ? reject(error): resolve(result);
            
        })
    });
 }

 function obtenerProfesor(tabla,id){
    return new Promise((resolve,reject)=>{
        conexion.query(`SELECT * FROM ${tabla} where id=${id}`, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }

 function obtenerProfesorCodigo(tabla,codigo){
    return new Promise((resolve,reject)=>{
        conexion.query(`SELECT * FROM ${tabla} where codigo_profesor=${codigo}`, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }
 function obtenerProfesorPersona(tabla,id_persona){
    return new Promise((resolve,reject)=>{
        conexion.query(`SELECT * FROM ${tabla} where id_persona=${id_persona}`, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }


 function eliminarProfesor(tabla, data){
    return new Promise((resolve,reject)=>{
        conexion.query(`DELETE FROM ${tabla} where id = ?`,data.id, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }

 function agregarProfesor(tabla, data){
    if (data&&(data.id==null||data.id==0)){
        return insertarProfesor(tabla, data);
    }else{
        return actualizarProfesor(tabla,data);
    }
 }


 function actualizarProfesor(tabla, data){
    return new Promise((resolve,reject)=>{
        conexion.query(`UPDATE ${tabla} SET ? where id = ?`,[data,data.id], (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }

 function insertarProfesor(tabla, data){
    return new Promise((resolve,reject)=>{
        conexion.query(`INSERT ${tabla} SET ?`,data, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }

 module.exports={
    obtenerProfesores, obtenerProfesor, agregarProfesor, eliminarProfesor,
    obtenerProfesorCodigo,obtenerProfesorPersona
 }



