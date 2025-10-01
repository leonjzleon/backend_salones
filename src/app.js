const express = require("express");
const config = require("./config");
const morgan = require("morgan");
const clientes = require("./modulos/clientes/rutas");
const salon = require("./modulos/salones/SalonRuta");
const facultad = require("./modulos/facultades/FacultadRuta");
const profesor = require("./modulos/profesores/ProfesorRuta");
const usuario = require("./modulos/usuarios/UsuarioRuta");
const horarioClases = require("./modulos/horarios/HorarioClasesRuta");
const asignatura = require("./modulos/asignaturas/AsignaturaRuta");
const persona = require("./modulos/personas/PersonaRuta");


const cors = require("cors");

const error = require("./red/errors");

//configuracion
const app = express();
app.set("port", config.app.port);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//midedleawere
app.use(morgan("dev"));
app.use(error);
app.use(cors());

//rutas
//app.use("/api/clientes", clientes); //esta es para un ejemplo
app.use("/api/salon", salon);
app.use("/api/facultad", facultad);
app.use("/api/profesor", profesor);
app.use("/api/usuario", usuario);
app.use("/api/horarioClases", horarioClases);
app.use("/api/asignatura", asignatura);
app.use("/api/persona", persona);


module.exports = app;
