const mysql= require('mysql');
 const config =require('../config');

 const dbconfig={
    host: config.mysql.host,
    user: config.mysql.user,
    password:config.mysql.password,
    database:config.mysql.database
 }

 let conexion;


 function conMysql(){
    conexion=mysql.createConnection(dbconfig);
    conexion.connect((err)=>{
        if(err){
            console.log('[dd error]', err)
            setTimeout(conMysql, timeout);
        }else{
            console.log('DB conectada');
        }
    });
    conexion.on('error', err=>{
        console.log('[dd error]', err)
        if(err.code==='PROTOCOL_CONNECTION_LOST'){
            conMysql();
        }else{
            throw err;
        }
    })

 }

 conMysql();

 function todos(tabla){
    return new Promise((resolve,reject)=>{
        conexion.query(`SELECT * FROM ${tabla}`, (error, result)=>{
            return error ? reject(error): resolve(result);
            
        })
    });
 }

 function uno(tabla,id){
    return new Promise((resolve,reject)=>{
        conexion.query(`SELECT * FROM ${tabla} where id=${id}`, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }

 function agregar(tabla, data){

 }

 function eliminar(tabla, data){
    return new Promise((resolve,reject)=>{
        conexion.query(`DELETE FROM ${tabla} where id = ?`,data.id, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }

 function agregar(tabla, data){
    if (data&&data.id==null){
        return insertar(tabla, data);
    }else{
        return actualizar(tabla,data);
    }
 }


 function actualizar(tabla, data){
    return new Promise((resolve,reject)=>{
        conexion.query(`UPDATE ${tabla} SET ? where id = ?`,[data,data.id], (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }

 function insertar(tabla, data){
    return new Promise((resolve,reject)=>{
        conexion.query(`INSERT ${tabla} SET ?`,data, (error, result)=>{
            return error ? reject(error): resolve(result);
                        
        })
    });
 }

 module.exports={
    todos, uno, agregar, eliminar
 }



