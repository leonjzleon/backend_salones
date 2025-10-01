const conexion = require("../../DB/config");

function obtenerHorarioSalon(codigo) {
  return new Promise((resolve, reject) => {
    conexion.query(
      `SELECT h.hora_inicio, h.hora_fin,h.id,
        hclunes.dia_semana_lunes,hclunes.asignatura_lunes, hclunes.profesor_lunes,hclunes.id id_horario_lunes
        ,hcmartes.dia_semana_martes,hcmartes.asignatura_martes, hcmartes.profesor_martes,hcmartes.id id_horario_martes
        ,hcmiercoles.dia_semana_miercoles,hcmiercoles.asignatura_miercoles, hcmiercoles.profesor_miercoles, hcmiercoles.id id_horario_miercoles
        ,hcjueves.dia_semana_jueves,hcjueves.asignatura_jueves, hcjueves.profesor_jueves, hcjueves.id id_horario_jueves
        ,hcviernes.dia_semana_viernes,hcviernes.asignatura_viernes, hcviernes.profesor_viernes, hcviernes.id id_horario_viernes
        FROM Horas h  
        left JOIN 
        (SELECT  d.nombre AS dia_semana_lunes, hc.asignatura as asignatura_lunes, hc.profesor as profesor_lunes,
        s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
        HorarioClases hc
        left JOIN DiasSemana d ON hc.id_dia_semana = d.id
        left join salon s 
        on s.id=hc.id_salon where s.codigo_salon='${codigo}' and d.nombre='Lunes')  hclunes 
        on 
        hclunes.id_hora = h.id
        left JOIN 
        (SELECT  d.nombre AS dia_semana_martes, hc.asignatura as asignatura_martes, hc.profesor as profesor_martes,
        s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
        HorarioClases hc
        left JOIN DiasSemana d ON hc.id_dia_semana = d.id
        left join salon s 
        on s.id=hc.id_salon where s.codigo_salon='${codigo}' and d.nombre='Martes')  hcmartes
        on 
        hcmartes.id_hora = h.id
        left JOIN 
        (SELECT  d.nombre AS dia_semana_miercoles, hc.asignatura as asignatura_miercoles, hc.profesor as profesor_miercoles,
        s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
        HorarioClases hc
        left JOIN DiasSemana d ON hc.id_dia_semana = d.id
        left join salon s 
        on s.id=hc.id_salon where s.codigo_salon='${codigo}' and d.nombre='Miercoles')  hcmiercoles
        on 
        hcmiercoles.id_hora = h.id
        left JOIN 
        (SELECT  d.nombre AS dia_semana_jueves, hc.asignatura as asignatura_jueves, hc.profesor as profesor_jueves,
        s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
        HorarioClases hc
        left JOIN DiasSemana d ON hc.id_dia_semana = d.id
        left join salon s 
        on s.id=hc.id_salon where s.codigo_salon='${codigo}' and d.nombre='Jueves')  hcjueves
        on 
        hcjueves.id_hora = h.id
        left JOIN 
        (SELECT  d.nombre AS dia_semana_viernes, hc.asignatura as asignatura_viernes, hc.profesor as profesor_viernes,
        s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
        HorarioClases hc
        left JOIN DiasSemana d ON hc.id_dia_semana = d.id
        left join salon s 
        on s.id=hc.id_salon where s.codigo_salon='${codigo}' and d.nombre='Viernes')  hcviernes
        on 
        hcviernes.id_hora = h.id 
        where h.tipo='L-V';`,
      (error, result) => {
        return error ? reject(error) : resolve(result);
      }
    );
  });
}

function agregarHorarioClases(tabla, data) {
  if (data && (data.id == null || data.id == 0)) {
    return insertarHorarioClases(tabla, data);
  } else {
    return actualizarHorarioClases(tabla, data);
  }
}

function obtenerHorarioDetalle(tabla, id_hora, id_dia_semana, id_salon){
  return new Promise((resolve,reject)=>{
    conexion.query(`SELECT * FROM ${tabla} where id_hora=${id_hora} 
      and id_dia_semana=${id_dia_semana} and id_salon=${id_salon}`, (error, result)=>{
        return error ? reject(error): resolve(result);
                    
    })
});
}

function actualizarHorarioClases(tabla, data) {
  return new Promise((resolve, reject) => {
    conexion.query(
      `UPDATE ${tabla} SET ? where id = ?`,
      [data, data.id],
      (error, result) => {
        return error ? reject(error) : resolve(result);
      }
    );
  });
}

function insertarHorarioClases(tabla, data) {
  return new Promise((resolve, reject) => {
    conexion.query(`INSERT ${tabla} SET ?`, data, (error, result) => {
      return error ? reject(error) : resolve(result);
    });
  });
}


//la funcion obtiene el horario por hora y codigo salon
function obtenerHorarioSalonId(codigo, idHora) {
  console.log(idHora)
  return new Promise((resolve, reject) => {
    conexion.query(
      `SELECT h.hora_inicio, h.hora_fin,h.id,
        hclunes.dia_semana_lunes,hclunes.asignatura_lunes, hclunes.profesor_lunes,hclunes.id id_horario_lunes
        ,hcmartes.dia_semana_martes,hcmartes.asignatura_martes, hcmartes.profesor_martes,hcmartes.id id_horario_martes
        ,hcmiercoles.dia_semana_miercoles,hcmiercoles.asignatura_miercoles, hcmiercoles.profesor_miercoles, hcmiercoles.id id_horario_miercoles
        ,hcjueves.dia_semana_jueves,hcjueves.asignatura_jueves, hcjueves.profesor_jueves, hcjueves.id id_horario_jueves
        ,hcviernes.dia_semana_viernes,hcviernes.asignatura_viernes, hcviernes.profesor_viernes, hcviernes.id id_horario_viernes
        FROM Horas h  
        left JOIN 
        (SELECT  d.nombre AS dia_semana_lunes, hc.asignatura as asignatura_lunes, hc.profesor as profesor_lunes,
        s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
        HorarioClases hc
        left JOIN DiasSemana d ON hc.id_dia_semana = d.id
        left join salon s 
        on s.id=hc.id_salon where s.codigo_salon='${codigo}' and d.nombre='Lunes')  hclunes 
        on 
        hclunes.id_hora = h.id
        left JOIN 
        (SELECT  d.nombre AS dia_semana_martes, hc.asignatura as asignatura_martes, hc.profesor as profesor_martes,
        s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
        HorarioClases hc
        left JOIN DiasSemana d ON hc.id_dia_semana = d.id
        left join salon s 
        on s.id=hc.id_salon where s.codigo_salon='${codigo}' and d.nombre='Martes')  hcmartes
        on 
        hcmartes.id_hora = h.id
        left JOIN 
        (SELECT  d.nombre AS dia_semana_miercoles, hc.asignatura as asignatura_miercoles, hc.profesor as profesor_miercoles,
        s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
        HorarioClases hc
        left JOIN DiasSemana d ON hc.id_dia_semana = d.id
        left join salon s 
        on s.id=hc.id_salon where s.codigo_salon='${codigo}' and d.nombre='Miercoles')  hcmiercoles
        on 
        hcmiercoles.id_hora = h.id
        left JOIN 
        (SELECT  d.nombre AS dia_semana_jueves, hc.asignatura as asignatura_jueves, hc.profesor as profesor_jueves,
        s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
        HorarioClases hc
        left JOIN DiasSemana d ON hc.id_dia_semana = d.id
        left join salon s 
        on s.id=hc.id_salon where s.codigo_salon='${codigo}' and d.nombre='Jueves')  hcjueves
        on 
        hcjueves.id_hora = h.id
        left JOIN 
        (SELECT  d.nombre AS dia_semana_viernes, hc.asignatura as asignatura_viernes, hc.profesor as profesor_viernes,
        s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
        HorarioClases hc
        left JOIN DiasSemana d ON hc.id_dia_semana = d.id
        left join salon s 
        on s.id=hc.id_salon where s.codigo_salon='${codigo}' and d.nombre='Viernes')  hcviernes
        on 
        hcviernes.id_hora = h.id 
        where h.id=${idHora};`,
      (error, result) => {
        return error ? reject(error) : resolve(result);
      }
    );
  });
}

function obtenerHorarioSalonSabado(codigo) {
  return new Promise((resolve, reject) => {
    conexion.query(
      `SELECT h.hora_inicio, h.hora_fin,h.id,
        hcsabado.dia_semana_sabado,hcsabado.asignatura_sabado, 
        hcsabado.profesor_sabado, hcsabado.id id_horario_sabado
        FROM Horas h  
        left JOIN 
        (SELECT  d.nombre AS dia_semana_sabado, hc.asignatura as asignatura_sabado, 
        hc.profesor as profesor_sabado,
        s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
        HorarioClases hc
        left JOIN DiasSemana d ON hc.id_dia_semana = d.id
        left join salon s 
        on s.id=hc.id_salon where s.codigo_salon='${codigo}' and d.nombre='Sabado')  hcsabado
        on 
        hcsabado.id_hora = h.id 
        where h.tipo='S';`,
      (error, result) => {
        return error ? reject(error) : resolve(result);
      }
    );
  });
}

function obtenerHorarioParaColores(tabla, porcentaje, id_dia_semana){

 const hora=calcularHoraPorcentaje(porcentaje);
  return new Promise((resolve,reject)=>{
    conexion.query(`SELECT horario.*,s.codigo_salon FROM horarioclases horario 
      inner join salon s on s.id=horario.id_salon inner join horas h on h.id=horario.id_hora where 
      ('${hora}' BETWEEN h.hora_inicio AND h.hora_fin)
      and id_dia_semana=${id_dia_semana}`, (error, result)=>{
        return error ? reject(error): resolve(result);
                    
    })
});
}

function calcularHoraPorcentaje(progress) {
  const horaInicialHoras = 7 // Hora inicial: 7 AM
  const horaInicialMinutos = 0 // Minutos inicial: 0

  const horaFinalHoras = 22 // Hora final: 10 PM
  const horaFinalMinutos = 10 // Minutos final: 10

  // Convertir horas a minutos
  const minutosHoraInicial = horaInicialHoras * 60 + horaInicialMinutos
  const minutosHoraFinal = horaFinalHoras * 60 + horaFinalMinutos

  // Calcular duración total del periodo en minutos
  const duracionTotalMinutos = minutosHoraFinal - minutosHoraInicial

  const minutosPorcentaje = (progress / 100) * duracionTotalMinutos

  // Calcular minutos seleccionados desde la hora inicial
  const minutosSeleccionados = minutosHoraInicial + minutosPorcentaje

  // Calcular horas y minutos resultantes
  let horasSeleccionadas = Math.floor(minutosSeleccionados / 60)
  let minutosRestantes = Math.round(minutosSeleccionados % 60)

  // Ajustar horas si es necesario (por ejemplo, si pasa de 24 horas)
  horasSeleccionadas = horasSeleccionadas % 24

  // Formatear la hora seleccionada en formato HH:mm
  const horaFormateada = `${horasSeleccionadas.toString()}:${minutosRestantes.toString()}`
  //setHoraFormato(horaFormateada)
  return horaFormateada
}

function eliminarHorario(tabla, data){
  return new Promise((resolve,reject)=>{
      conexion.query(`DELETE FROM ${tabla} where id = ?`,data.id, (error, result)=>{
          return error ? reject(error): resolve(result);
                      
      })
  });
}

module.exports = {
  agregarHorarioClases,
  obtenerHorarioSalon,
  obtenerHorarioSalonId, 
  obtenerHorarioDetalle,
  obtenerHorarioParaColores,
  obtenerHorarioSalonSabado,
  eliminarHorario
};
