SELECT h.hora_inicio, h.hora_fin,
hclunes.dia_semana_lunes,hclunes.asignatura_lunes, hclunes.profesor_lunes
,hcmartes.dia_semana_martes,hcmartes.asignatura_martes, hcmartes.profesor_martes
,hcmiercoles.dia_semana_miercoles,hcmiercoles.asignatura_miercoles, hcmiercoles.profesor_miercoles
,hcjueves.dia_semana_jueves,hcjueves.asignatura_jueves, hcjueves.profesor_jueves
,hcviernes.dia_semana_viernes,hcviernes.asignatura_viernes, hcviernes.profesor_viernes
FROM Horas h  
left JOIN 
(SELECT  d.nombre AS dia_semana_lunes, hc.asignatura as asignatura_lunes, hc.profesor as profesor_lunes,
s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
HorarioClases hc
left JOIN DiasSemana d ON hc.id_dia_semana = d.id
left join salon s 
on s.id=hc.id_salon where s.codigo_salon='SJ110' and d.nombre='Lunes')  hclunes 
on 
hclunes.id_hora = h.id
left JOIN 
(SELECT  d.nombre AS dia_semana_martes, hc.asignatura as asignatura_martes, hc.profesor as profesor_martes,
s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
HorarioClases hc
left JOIN DiasSemana d ON hc.id_dia_semana = d.id
left join salon s 
on s.id=hc.id_salon where s.codigo_salon='SJ110' and d.nombre='Martes')  hcmartes
on 
hcmartes.id_hora = h.id
left JOIN 
(SELECT  d.nombre AS dia_semana_miercoles, hc.asignatura as asignatura_miercoles, hc.profesor as profesor_miercoles,
s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
HorarioClases hc
left JOIN DiasSemana d ON hc.id_dia_semana = d.id
left join salon s 
on s.id=hc.id_salon where s.codigo_salon='SJ110' and d.nombre='Miercoles')  hcmiercoles
on 
hcmiercoles.id_hora = h.id
left JOIN 
(SELECT  d.nombre AS dia_semana_jueves, hc.asignatura as asignatura_jueves, hc.profesor as profesor_jueves,
s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
HorarioClases hc
left JOIN DiasSemana d ON hc.id_dia_semana = d.id
left join salon s 
on s.id=hc.id_salon where s.codigo_salon='SJ110' and d.nombre='Jueves')  hcjueves
on 
hcjueves.id_hora = h.id
left JOIN 
(SELECT  d.nombre AS dia_semana_viernes, hc.asignatura as asignatura_viernes, hc.profesor as profesor_viernes,
s.nombresalon, s.codigo_salon, hc.id, hc.id_hora from 
HorarioClases hc
left JOIN DiasSemana d ON hc.id_dia_semana = d.id
left join salon s 
on s.id=hc.id_salon where s.codigo_salon='SJ110' and d.nombre='Viernes')  hcviernes
on 
hcviernes.id_hora = h.id
;