-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 23-07-2024 a las 23:14:06
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `ejemplo`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `clientes`
--

CREATE TABLE `clientes` (
  `id` int(11) NOT NULL,
  `nombre` varchar(20) NOT NULL,
  `edad` int(3) NOT NULL,
  `profesion` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `clientes`
--

INSERT INTO `clientes` (`id`, `nombre`, `edad`, `profesion`) VALUES
(2, 'jhoan', 26, 'ingenieros'),
(3, 'jhoan anacona', 26, 'ingenieros');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `diassemana`
--

CREATE TABLE `diassemana` (
  `id` int(11) NOT NULL,
  `nombre` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `diassemana`
--

INSERT INTO `diassemana` (`id`, `nombre`) VALUES
(1, 'Lunes'),
(2, 'Martes'),
(3, 'Miércoles'),
(4, 'Jueves'),
(5, 'Viernes'),
(6, 'Sabado'),
(7, 'Domingo');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `facultad`
--

CREATE TABLE `facultad` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `facultad`
--

INSERT INTO `facultad` (`id`, `nombre`, `descripcion`) VALUES
(3, 'Ingenieria Sistemas', 'es una carrera'),
(4, 'Psicologia', 'es una carrera'),
(5, 'Ingenieria industrial', 'es una carrera');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `horarioclases`
--

CREATE TABLE `horarioclases` (
  `id` int(11) NOT NULL,
  `id_hora` int(11) DEFAULT NULL,
  `id_dia_semana` int(11) DEFAULT NULL,
  `asignatura` varchar(50) DEFAULT NULL,
  `profesor` varchar(50) DEFAULT NULL,
  `id_salon` int(11) NOT NULL,
  `id_asignatura` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `horarioclases`
--

INSERT INTO `horarioclases` (`id`, `id_hora`, `id_dia_semana`, `asignatura`, `profesor`, `id_salon`, `id_asignatura`) VALUES
(105, 1, 1, 'Matematicas||esp01', 'Carlos Campo||P123', 4, 0),
(106, 1, 5, 'Matematicas||esp01', 'Carlos Campo||P123', 4, 0),
(107, 15, 5, 'Matematicas', 'Carlos Campo', 8, 0),
(108, 16, 1, 'Matematicas||esp01', 'N/A||NA', 4, 0),
(109, 1, 5, 'Matematicas||esp01', 'Carlos Campo||P123', 8, 0);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `horas`
--

CREATE TABLE `horas` (
  `id` int(11) NOT NULL,
  `hora_inicio` time DEFAULT NULL,
  `hora_fin` time DEFAULT NULL,
  `tipo` varchar(12) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `horas`
--

INSERT INTO `horas` (`id`, `hora_inicio`, `hora_fin`, `tipo`) VALUES
(1, '07:00:00', '08:00:00', 'L-V'),
(2, '08:00:00', '09:00:00', 'L-V'),
(3, '09:00:00', '10:00:00', 'L-V'),
(4, '10:00:00', '11:00:00', 'L-V'),
(5, '11:00:00', '12:00:00', 'L-V'),
(6, '12:00:00', '13:00:00', 'L-V'),
(7, '13:00:00', '14:00:00', 'L-V'),
(8, '14:00:00', '15:00:00', 'L-V'),
(9, '15:00:00', '16:00:00', 'L-V'),
(10, '17:00:00', '18:00:00', 'L-V'),
(11, '18:00:00', '18:50:00', 'L-V'),
(12, '18:50:00', '19:40:00', 'L-V'),
(13, '19:40:00', '20:30:00', 'L-V'),
(14, '20:30:00', '21:20:00', 'L-V'),
(15, '21:20:00', '22:10:00', 'L-V'),
(16, '07:00:00', '07:50:00', 'S'),
(17, '07:50:00', '08:40:00', 'S'),
(18, '08:40:00', '09:30:00', 'S'),
(19, '09:30:00', '10:20:00', 'S'),
(20, '10:20:00', '11:10:00', 'S'),
(21, '11:10:00', '12:00:00', 'S'),
(22, '12:00:00', '13:00:00', 'S'),
(23, '13:00:00', '13:50:00', 'S'),
(24, '13:50:00', '14:40:00', 'S'),
(25, '14:40:00', '15:30:00', 'S'),
(26, '15:30:00', '16:20:00', 'S'),
(27, '16:20:00', '17:10:00', 'S'),
(28, '17:10:00', '18:00:00', 'S'),
(29, '18:00:00', '18:50:00', 'S'),
(30, '18:50:00', '19:40:00', 'S'),
(31, '19:40:00', '20:30:00', 'S'),
(32, '20:30:00', '21:20:00', 'S'),
(33, '21:20:00', '22:10:00', 'S');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `materiaacademica`
--

CREATE TABLE `materiaacademica` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `codigo` varchar(10) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `id_facultad` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `materiaacademica`
--

INSERT INTO `materiaacademica` (`id`, `nombre`, `codigo`, `descripcion`, `id_facultad`) VALUES
(1, 'N/A', 'na', NULL, NULL),
(2, 'Matematicas', 'esp01', NULL, 4),
(3, 'Español', 'esp', 'español', 4);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `persona`
--

CREATE TABLE `persona` (
  `id` int(11) NOT NULL,
  `cod_tipo_id` varchar(20) NOT NULL,
  `num_id` varchar(50) NOT NULL,
  `nombres` varchar(50) NOT NULL,
  `apellidos` varchar(50) NOT NULL,
  `estado` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `persona`
--

INSERT INTO `persona` (`id`, `cod_tipo_id`, `num_id`, `nombres`, `apellidos`, `estado`) VALUES
(1, 'CC', '1234', 'Pablo', 'Campos', 1),
(2, 'CC', '1233', '111', '111', 1),
(3, 'CC', '111', '111', '11111', 1),
(4, 'CC', '11188', 'Andres', 'Campo', 1),
(5, 'TI', '1222', 'campos', 'calor', 1),
(6, 'CC', '1234555', 'pedro', 'pedro', 1),
(7, 'CC', '11123', 'ii', 'iii', 1),
(8, 'CC', '1231', 'loren', 'majin', 0),
(9, 'CC', '1997', 'silvio', 'campo', 1),
(10, 'CC', '19971', 'antony', 'pa', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `profesor`
--

CREATE TABLE `profesor` (
  `id` int(11) NOT NULL,
  `codigo_profesor` varchar(255) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `profesor`
--

INSERT INTO `profesor` (`id`, `codigo_profesor`, `nombre`, `email`, `telefono`) VALUES
(3, 'NA', 'N/A', 'na@gmaill.com.co', '12223'),
(7, 'P123', 'Carlos Campo', 'carloscampo@example.com', NULL),
(8, 'P1234', 'Camila Campo', 'cam@gmail.com', '0000000');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `rol`
--

CREATE TABLE `rol` (
  `id` int(11) NOT NULL,
  `descripcion` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `rol`
--

INSERT INTO `rol` (`id`, `descripcion`) VALUES
(1, 'Administrador'),
(2, 'Profesor'),
(3, 'Estudiante'),
(4, 'Anonimo');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `salon`
--

CREATE TABLE `salon` (
  `id` int(11) NOT NULL,
  `codigo_salon` varchar(20) NOT NULL,
  `nombresalon` varchar(100) NOT NULL,
  `capacidadsalon` int(11) NOT NULL,
  `ubicacion` varchar(100) DEFAULT NULL,
  `tiposalon` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `salon`
--

INSERT INTO `salon` (`id`, `codigo_salon`, `nombresalon`, `capacidadsalon`, `ubicacion`, `tiposalon`) VALUES
(4, 'SJ110', 'AULA 110', 26, 'SANJOSE', 'aula'),
(5, 'SJ111', 'AULA 111', 25, 'SANJOSE', 'aula'),
(6, 'SJ112', 'AULA 112', 25, 'SANJOSE', 'aula'),
(7, 'SJ117', 'AULA 117', 25, 'SANJOSE', 'aula'),
(8, 'SJ202', 'AULA 202', 25, 'SANJOSE', 'aula'),
(9, 'SJ203', 'AULA 203', 25, 'SANJOSE', 'aula'),
(10, 'SJ204', 'AULA 204', 25, 'SANJOSE', 'aula'),
(11, 'SJ205', 'AULA 205', 25, 'SANJOSE', 'aula'),
(12, '11', '1111333', 25, 'SANJOSE', 'Aula'),
(13, '122233', '122222', 25, 'SANJOSE', 'Aula');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuario`
--

CREATE TABLE `usuario` (
  `id` int(11) NOT NULL,
  `id_persona` int(11) NOT NULL,
  `nombre_usuario` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `contrasena` varchar(255) NOT NULL,
  `id_rol` int(11) NOT NULL,
  `rol` varchar(50) DEFAULT 'usuario',
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuario`
--

INSERT INTO `usuario` (`id`, `id_persona`, `nombre_usuario`, `email`, `contrasena`, `id_rol`, `rol`, `fecha_creacion`) VALUES
(10, 1, 'janacona2', 'an@gmail.com', '$2b$05$DaoQBvVr72COqdqB7JQbReuRArylr70/WLmZTRwSqowrmgcLHK15e', 1, '1', '2024-05-26 08:34:19'),
(17, 4, 'profeandres', 'profeandres@gmail.com', '$2b$05$tQ/XCQEtoYPZFFzPFc0Q.uXyXkkxjVH6QeK/m.dKyyK6bC2T/MXQK', 2, '2', '2024-07-22 02:23:36'),
(22, 2, 'eres', 'ea@gmail.com', '$2b$05$tUz9Wy1LoM3NAqdaaqh0KeGY3KgsNq4hWbrGmj9adDjHelTxoLT/e', 2, '2', '2024-07-22 23:01:38');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `clientes`
--
ALTER TABLE `clientes`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `diassemana`
--
ALTER TABLE `diassemana`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `facultad`
--
ALTER TABLE `facultad`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `horarioclases`
--
ALTER TABLE `horarioclases`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_hora` (`id_hora`),
  ADD KEY `id_dia_semana` (`id_dia_semana`);

--
-- Indices de la tabla `horas`
--
ALTER TABLE `horas`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `materiaacademica`
--
ALTER TABLE `materiaacademica`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `codigo` (`codigo`);

--
-- Indices de la tabla `persona`
--
ALTER TABLE `persona`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `profesor`
--
ALTER TABLE `profesor`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `codigo_profesor` (`codigo_profesor`);

--
-- Indices de la tabla `rol`
--
ALTER TABLE `rol`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `salon`
--
ALTER TABLE `salon`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuario`
--
ALTER TABLE `usuario`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre_usuario` (`nombre_usuario`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `clientes`
--
ALTER TABLE `clientes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `diassemana`
--
ALTER TABLE `diassemana`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `facultad`
--
ALTER TABLE `facultad`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `horarioclases`
--
ALTER TABLE `horarioclases`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=110;

--
-- AUTO_INCREMENT de la tabla `horas`
--
ALTER TABLE `horas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT de la tabla `materiaacademica`
--
ALTER TABLE `materiaacademica`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `persona`
--
ALTER TABLE `persona`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `profesor`
--
ALTER TABLE `profesor`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `rol`
--
ALTER TABLE `rol`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `salon`
--
ALTER TABLE `salon`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT de la tabla `usuario`
--
ALTER TABLE `usuario`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `horarioclases`
--
ALTER TABLE `horarioclases`
  ADD CONSTRAINT `horarioclases_ibfk_1` FOREIGN KEY (`id_hora`) REFERENCES `horas` (`id`),
  ADD CONSTRAINT `horarioclases_ibfk_2` FOREIGN KEY (`id_dia_semana`) REFERENCES `diassemana` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
