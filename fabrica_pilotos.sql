-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost:3306
-- Tiempo de generación: 08-04-2025 a las 17:31:37
-- Versión del servidor: 10.6.21-MariaDB-0ubuntu0.22.04.2
-- Versión de PHP: 8.3.17

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `fabrica_pilotos`
--

DELIMITER $$
--
-- Procedimientos
--
CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_ANULAR_INGRESO` (IN `IDINGRESO` INT)   BEGIN
DECLARE CANTIDAD INT;
DECLARE IDPRODUCTO INT;
DECLARE STOCKACTUAL DECIMAL(10,2);
DECLARE IDDETALLE INT;
UPDATE ingreso SET
	ingreso_estatus = 'ANULADO'
WHERE
	ingreso_id = IDINGRESO;
SET @CANTIDAD:=(SELECT COUNT(*) FROM detalleingreso WHERE detalleingreso_estatus = 'INGRESADO' AND ingreso_id = IDINGRESO);
WHILE @CANTIDAD > 0 DO
	SET @IDPRODUCTO:=(SELECT producto_id FROM detalleingreso WHERE detalleingreso_estatus = 'INGRESADO' AND ingreso_id = IDINGRESO LIMIT 1);
    SET @IDDETALLE:=(SELECT detalleingreso_id FROM detalleingreso WHERE detalleingreso_estatus = 'INGRESADO' AND ingreso_id = IDINGRESO LIMIT 1);
    SET @STOCKACTUAL:=(SELECT producto_stock FROM producto WHERE producto_id = @IDPRODUCTO);
    UPDATE producto SET
    	producto_stock = @STOCKACTUAL - (SELECT detalleingreso_cantidad FROM detalleingreso WHERE detalleingreso_estatus = 'INGRESADO' AND ingreso_id = IDINGRESO LIMIT 1)
    WHERE producto_id = @IDPRODUCTO;
    UPDATE detalleingreso SET
    	detalleingreso_estatus = 'ANULADO'
   	WHERE detalleingreso_id = @IDDETALLE;
	SET @CANTIDAD:=@CANTIDAD - 1;
END WHILE;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_ANULAR_TICKET_PEDIDO` (IN `TICKET_CODIGO` INT)   BEGIN
    UPDATE ticket
    SET estado = 'ANULADO'
    WHERE ticket_id = TICKET_CODIGO;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_ANULAR_VENTA` (IN `IDVENTA` INT)   BEGIN
DECLARE CANTIDAD INT;
DECLARE IDPRODUCTO INT;
DECLARE STOCKACTUAL DECIMAL(10,2);
DECLARE IDDETALLE INT;
UPDATE venta SET
	venta_estatus = 'ANULADO'
WHERE
	venta_id = IDVENTA;
SET @CANTIDAD:=(SELECT COUNT(*) FROM detalleventa WHERE detalleventa_estatus = 'INGRESADO' AND venta_id = IDVENTA);
WHILE @CANTIDAD > 0 DO
	SET @IDPRODUCTO:=(SELECT producto_id FROM detalleventa WHERE detalleventa_estatus = 'INGRESADO' AND venta_id = IDVENTA LIMIT 1);
    SET @IDDETALLE:=(SELECT detalleventa_id FROM detalleventa WHERE detalleventa_estatus = 'INGRESADO' AND venta_id = IDVENTA LIMIT 1);
    SET @STOCKACTUAL:=(SELECT producto_stock FROM producto WHERE producto_id = @IDPRODUCTO);
    UPDATE producto SET
    	producto_stock = @STOCKACTUAL + (SELECT detalleventa_cantidad FROM detalleventa WHERE detalleventa_estatus = 'INGRESADO' AND venta_id = IDVENTA LIMIT 1)
    WHERE producto_id = @IDPRODUCTO;
    UPDATE detalleventa SET
    	detalleventa_estatus = 'ANULADO'
   	WHERE detalleventa_id = @IDDETALLE;
	SET @CANTIDAD:=@CANTIDAD - 1;
END WHILE;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_EDITAR_CATEGORIA` (IN `ID` INT, IN `CATEGORIA` VARCHAR(50), IN `ESTATUS` VARCHAR(20))   BEGIN
DECLARE CANTIDAD INT;
DECLARE CATEGORIAACTUAL VARCHAR(100);
SET @CATEGORIAACTUAL:=(SELECT categoria_nombre FROM categoria WHERE categoria_id = ID);
IF @CATEGORIAACTUAL = CATEGORIA THEN
	UPDATE categoria SET
    categoria_estatus = ESTATUS
    WHERE categoria_id = ID;
    SELECT 1;
ELSE
	SET CANTIDAD:=(SELECT COUNT(*) FROM categoria WHERE categoria_nombre = CATEGORIA);
    IF CANTIDAD = 0 THEN
    	UPDATE categoria SET
        categoria_nombre = CATEGORIA,
    	categoria_estatus = ESTATUS
    	WHERE categoria_id = ID;
        SELECT 1;
    ELSE
    	SELECT 2;
    END IF;
END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_EDITAR_CONTRA_PROFILE` (IN `ID` INT, IN `CONTRANUEVA` VARCHAR(255))   UPDATE usuario SET
usuario_password = CONTRANUEVA
WHERE usuario_id = ID$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_EDITAR_ESTATUSCLIENTE` (IN `IDCLIENTE` INT, IN `ESTATUS` VARCHAR(10))   UPDATE cliente SET
cliente_estatus = ESTATUS
WHERE cliente_id = IDCLIENTE$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_EDITAR_ESTATUSPROVEEDOR` (IN `IDPROVEEDOR` INT, IN `ESTATUS` VARCHAR(10))   UPDATE proveedor SET
proveedor_estatus = ESTATUS
WHERE proveedor_id = IDPROVEEDOR$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_EDITAR_PERSONA` (IN `IDPERSONA` INT, IN `NOMBRE` VARCHAR(100), IN `APEPAT` VARCHAR(50), IN `APEMAT` VARCHAR(50), IN `TIPODOCUMENTO` VARCHAR(12), IN `NUMERODOCUMENTOA` VARCHAR(50), IN `NUMERODOCUMENTON` VARCHAR(50), IN `SEXO` VARCHAR(10), IN `TELEFONO` VARCHAR(12), IN `ESTATUS` VARCHAR(10))   BEGIN
DECLARE CANTIDAD INT;
IF NUMERODOCUMENTOA = NUMERODOCUMENTON THEN
	UPDATE persona SET
    persona_nombre = NOMBRE,
    persona_apepat = APEPAT,
    persona_apemat = APEMAT,
    persona_tipodocumento = TIPODOCUMENTO,
    persona_sexo = SEXO,
    persona_telefono = TELEFONO,
    persona_estatus = ESTATUS
    WHERE persona_id = IDPERSONA;
    SELECT 1;
ELSE
	SET @CANTIDAD:=(SELECT COUNT(*) FROM persona WHERE persona_nrodocumento = NUMERODOCUMENTON);
    IF @CANTIDAD = 0 THEN
    	UPDATE persona SET
        persona_nombre = NOMBRE,
        persona_apepat = APEPAT,
        persona_apemat = APEMAT,
        persona_tipodocumento = TIPODOCUMENTO,
        persona_nrodocumento = NUMERODOCUMENTON,
        persona_sexo = SEXO,
        persona_telefono = TELEFONO,
        persona_estatus = ESTATUS
        WHERE persona_id = IDPERSONA;
        SELECT 1;
    ELSE
    	SELECT 2;
    END IF;
END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_EDITAR_PRODUCTO` (IN `ID` INT, IN `PRODUCTO` VARCHAR(255), IN `PRESENTACION` VARCHAR(255), IN `PRECIOVENTA` DECIMAL(10,2), IN `DESCRIPCION` VARCHAR(255), IN `ESTATUS` VARCHAR(10), IN `IDCATEGORIA` INT, IN `IDUNIDADMEDIDA` INT)   BEGIN
DECLARE CANTIDAD INT;
DECLARE PRODUCTOACTUAL VARCHAR(255);
SET @PRODUCTOACTUAL:=(SELECT producto_nombre FROM producto WHERE producto_id = ID);
IF @PRODUCTOACTUAL = PRODUCTO THEN
	UPDATE producto SET
    producto_presentacion = PRESENTACION,
    producto_descripcion = DESCRIPCION,
    producto_precioventa = PRECIOVENTA,
    producto_estatus = ESTATUS,
    categoria_id = IDCATEGORIA,
    unidad_id = IDUNIDADMEDIDA
    WHERE producto_id = ID;
	SELECT 1;
ELSE
	SET @CANTIDAD:=(SELECT COUNT(*) FROM producto WHERE producto_nombre = PRODUCTO);
    IF @CANTIDAD = 0 THEN
    	UPDATE producto SET
        producto_nombre = PRODUCTO,
        producto_presentacion = PRESENTACION,
        producto_descripcion = DESCRIPCION,
        producto_precioventa = PRECIOVENTA,
        producto_estatus = ESTATUS,
        categoria_id = IDCATEGORIA,
        unidad_id = IDUNIDADMEDIDA
        WHERE producto_id = ID;
        SELECT 1;
    ELSE
    	SELECT 2;
    END IF;
END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_EDITAR_PRODUCTO_FOTO` (IN `ID` INT, IN `FOTO` VARCHAR(255))   BEGIN
UPDATE producto SET
producto_foto = FOTO
WHERE producto_id = ID;
SELECT 1;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_EDITAR_PROFILE` (IN `ID` INT, IN `NOMBRE` VARCHAR(100), IN `APEPAT` VARCHAR(50), IN `APEMAT` VARCHAR(50), IN `TIPODOCUMENTO` VARCHAR(12), IN `NUMERODOCUMENTO` VARCHAR(50), IN `SEXO` VARCHAR(10), IN `TELEFONO` VARCHAR(12))   BEGIN
DECLARE CANTIDAD INT;
DECLARE IDPERSONA INT;
DECLARE NUMERODOCUMENTOACTUAL INT;
SET @IDPERSONA:=(SELECT persona_id FROM usuario WHERE usuario_id = ID);
SET @NUMERODOCUMENTOACTUAL:=(SELECT persona_nrodocumento FROM persona WHERE persona_id = @IDPERSONA);
IF @NUMERODOCUMENTOACTUAL = NUMERODOCUMENTO THEN
	UPDATE persona SET
    persona_nombre = NOMBRE,
    persona_apepat = APEPAT,
    persona_apemat = APEMAT,
    persona_tipodocumento = TIPODOCUMENTO,
    persona_sexo = SEXO,
    persona_telefono = TELEFONO
    WHERE persona_id = @IDPERSONA;
    SELECT 1;
ELSE
	SET @CANTIDAD:=(SELECT COUNT(*) FROM persona WHERE persona_nrodocumento = NUMERODOCUMENTO);
	IF @CANTIDAD = 0 THEN
	UPDATE persona SET
    persona_nombre = NOMBRE,
    persona_apepat = APEPAT,
    persona_apemat = APEMAT,
    persona_nrodocumento = NUMERODOCUMENTO,
    persona_tipodocumento = TIPODOCUMENTO,
    persona_sexo = SEXO,
    persona_telefono = TELEFONO
    WHERE persona_id = @IDPERSONA;
    SELECT 1;
ELSE
	SELECT 2;
	END IF;
END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_EDITAR_PROVEEDOR` (IN `IDPROVEEDOR` INT, IN `RAZONSOCIAL` VARCHAR(255), IN `NOMCONTACTO` VARCHAR(255), IN `NUMCONTACTO` VARCHAR(12))   UPDATE proveedor SET
proveedor_razonsocial = RAZONSOCIAL,
proveedor_contacto = NOMCONTACTO,
proveedor_numcontacto = NUMCONTACTO
WHERE proveedor_id = IDPROVEEDOR$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_EDITAR_ROL` (IN `ID` INT, IN `ROLACTUAL` VARCHAR(15), IN `ROLNUEVO` VARCHAR(15), IN `ESTATUS` VARCHAR(10))   BEGIN
DECLARE CANTIDAD INT;
IF ROLACTUAL = ROLNUEVO THEN
	UPDATE rol SET
    rol_estatus = ESTATUS
    WHERE rol_id = ID;
    SELECT 1;
ELSE
	SET CANTIDAD:=(SELECT COUNT(*) FROM rol WHERE rol_nombre = ROLNUEVO);
    IF CANTIDAD = 0 THEN
    	UPDATE rol SET
        rol_nombre = ROLNUEVO,
    	rol_estatus = ESTATUS
    	WHERE rol_id = ID;
        SELECT 1;
    ELSE
    	SELECT 2;
    END IF;
END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_EDITAR_UNIDADMEDIDA` (IN `ID` INT, IN `UNIDADMEDIDA` VARCHAR(100), IN `UNIDADMEDIDAABREVIATURA` VARCHAR(20), IN `ESTATUS` VARCHAR(20))   BEGIN
DECLARE CANTIDAD INT;
DECLARE UNIDADMEDIDAACTUAL VARCHAR(100);
SET @UNIDADMEDIDAACTUAL:=(SELECT unidad_nombre FROM unidadmedida WHERE unidad_id = ID);
IF @UNIDADMEDIDAACTUAL = UNIDADMEDIDA THEN
	UPDATE unidadmedida SET
    unidad_abreviatura = UNIDADMEDIDAABREVIATURA,
    unidad_estatus = ESTATUS
    WHERE unidad_id = ID;
    SELECT 1;
ELSE
	SET CANTIDAD:=(SELECT COUNT(*) FROM unidadmedida WHERE unidad_nombre = UNIDADMEDIDA);
    IF CANTIDAD = 0 THEN
    	UPDATE unidadmedida SET
        unidad_nombre = UNIDADMEDIDA,
        unidad_abreviatura = UNIDADMEDIDAABREVIATURA,
    	unidad_estatus = ESTATUS
    	WHERE unidad_id = ID;
        SELECT 1;
    ELSE
    	SELECT 2;
    END IF;
END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_EDITAR_USUARIO` (IN `ID` INT, IN `ESTATUS` VARCHAR(10), IN `EMAIL` VARCHAR(255), IN `IDPERSONA` INT, IN `IDROL` INT)   BEGIN
DECLARE CANTIDAD INT;
DECLARE EMAILACTUAL VARCHAR(50);
SET @EMAILACTUAL:=(SELECT usuario_email FROM usuario WHERE usuario_id = ID);
IF @EMAILACTUAL = EMAIL THEN
	UPDATE usuario SET
    persona_id = IDPERSONA,
    rol_id = IDROL,
    usuario_estatus = ESTATUS
    WHERE usuario_id = ID;
	SELECT 1;
ELSE
	SET @CANTIDAD:=(SELECT COUNT(*) FROM usuario WHERE usuario_email = EMAIL);
    IF @CANTIDAD = 0 THEN
    	UPDATE usuario SET
        persona_id = IDPERSONA,
        rol_id = IDROL,
        usuario_estatus = ESTATUS,
        usuario_email = EMAIL
        WHERE usuario_id = ID;
        SELECT 1;
    ELSE
    	SELECT 2;
    END IF;
END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_EDITAR_USUARIO_FOTO` (IN `ID` INT, IN `FOTO` VARCHAR(250))   BEGIN
UPDATE usuario SET
usuario_imagen = FOTO
WHERE usuario_id = ID;
SELECT 1;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_CATEGORIA` ()   SELECT
	categoria.categoria_id,
    categoria.categoria_nombre,
    categoria.categoria_fregistro,
    categoria.categoria_estatus
FROM
	categoria$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_CLIENTE` ()   SELECT
    a.persona_id,
    concat_ws(' ',a.persona_nombre,a.persona_apepat,a.persona_apemat) AS persona,
    a.persona_nrodocumento,
    a.persona_tipodocumento,
    a.persona_sexo,
    a.persona_telefono,
    b.cliente_id,
    b.cliente_estatus,
    b.cliente_fregistro
FROM
    persona a
JOIN
    cliente b ON a.persona_id = b.persona_id$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_COMBO_CATEGORIA` ()   SELECT
	categoria.categoria_id,
    categoria.categoria_nombre
FROM
	categoria
WHERE
	categoria.categoria_estatus = 'ACTIVO'$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_COMBO_CLIENTE` ()   SELECT
	cliente.cliente_id,
    persona.persona_nrodocumento,
	CONCAT_WS(' ', persona.persona_nombre, persona.persona_apepat, persona.persona_apemat) AS cliente
FROM
	cliente
INNER JOIN
	persona
ON
	cliente.persona_id = persona.persona_id
WHERE
	cliente.cliente_estatus = 'ACTIVO'$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_COMBO_PERSONA` ()   SELECT
	persona.persona_id,
    CONCAT_WS(' ',persona.persona_nombre,persona.persona_apepat,persona.persona_apemat)
FROM
	persona
WHERE
	persona.persona_estatus = 'ACTIVO'$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_COMBO_PRODUCTO` ()   SELECT producto_id, producto_nombre, producto_stock, producto_precioventa FROM producto WHERE producto_estatus = 'ACTIVO'$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_COMBO_PROVEEDOR` ()   SELECT proveedor_id, proveedor_razonsocial FROM proveedor WHERE proveedor_estatus = 'ACTIVO'$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_COMBO_ROL` ()   SELECT
	rol.rol_id,
    rol.rol_nombre
FROM
	rol
WHERE
	rol.rol_estatus = 'ACTIVO'$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_COMBO_UNIDADMEDIDA` ()   SELECT
	unidadmedida.unidad_id,
    unidadmedida.unidad_nombre
FROM
	unidadmedida
WHERE
	unidadmedida.unidad_estatus = 'ACTIVO'$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_INGRESO` (IN `FECHAINICIO` DATE, IN `FECHAFIN` DATE)   SELECT
	ingreso.ingreso_id,
    ingreso.ingreso_tipocomprobante,
    ingreso.ingreso_seriecomprobante,
    ingreso.ingreso_numcomprobante,
    ingreso.ingreso_fecha,
    ingreso.ingreso_impuesto,
    ingreso.ingreso_total,
    ingreso.ingreso_estatus,
    ingreso.proveedor_id,
    ingreso.usuario_id,
    usuario.usuario_nombre,
    proveedor.proveedor_razonsocial,
    CONCAT_WS(' ',persona.persona_nombre,persona.persona_apepat,persona.persona_apemat) AS proveedor
FROM
	ingreso
INNER JOIN
	usuario
ON
	ingreso.usuario_id = usuario.usuario_id
INNER JOIN
	proveedor
ON
	ingreso.proveedor_id = proveedor.proveedor_id
INNER JOIN
	persona
ON
	proveedor.persona_id = persona.persona_id
WHERE
    ingreso.ingreso_fecha BETWEEN FECHAINICIO AND FECHAFIN$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_PERSONA` ()   SELECT
	CONCAT_WS(' ',persona_nombre,persona_apepat,persona_apemat) as persona,
	persona.persona_id,
    persona.persona_nombre,
    persona.persona_apepat,
    persona.persona_apemat,
    persona.persona_nrodocumento,
    persona.persona_tipodocumento,
    persona.persona_sexo,
    persona.persona_telefono,
    persona.persona_estatus
FROM
	persona$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_PRODUCTO` ()   SELECT
    a.producto_id,
    a.producto_nombre,
    a.producto_presentacion,
    a.producto_descripcion,
    a.categoria_id,
    b.categoria_nombre,
    a.unidad_id,
    c.unidad_nombre,
    a.producto_stock,
    a.producto_precioventa,
    a.producto_foto,
    a.producto_estatus
FROM
    producto a
JOIN
    categoria b ON a.categoria_id = b.categoria_id
JOIN
    unidadmedida c ON a.unidad_id = c.unidad_id$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_PROVEEDOR` ()   SELECT
    a.proveedor_id,
    a.proveedor_razonsocial,
    a.proveedor_numcontacto,
    a.proveedor_contacto,
    a.proveedor_estatus,
    a.persona_id,
    CONCAT_WS(' ',b.persona_nombre,b.persona_apepat,b.persona_apemat) AS persona,
    b.persona_nrodocumento,
    b.persona_tipodocumento,
    b.persona_sexo,
    b.persona_telefono
FROM
    proveedor a
JOIN
    persona b ON a.persona_id = b.persona_id$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_REPORTES` ()   BEGIN
    SELECT
        reporte_id,
        reporte_modulo,
        reporte_tipo
    FROM reportes;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_ROL` ()   SELECT
	rol.rol_id,
    rol.rol_feregistro,
    rol.rol_nombre,
    rol.rol_estatus
FROM
	rol$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_TICKET_PEDIDO` ()   BEGIN
    SELECT
        ticket_id,
        nombres_cliente,
        apellidos_cliente,
        cedula_cliente,
        telefono_cliente,
        metodo_envio,
        forma_pago,
        nro_ticket,
        fecha_registro,
        total_pedido,
        estado
    FROM ticket;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_TICKET_PEDIDO_DETALLES` (IN `CODIGO` INT)   BEGIN
    SELECT
        detalleticket_id,
        ticket_id,
        producto_id,
        nombre_producto,
        precio,
        cantidad,
        talla,
        subtotal
    FROM detalleticket
    WHERE ticket_id = CODIGO;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_UNIDADMEDIDA` ()   SELECT
	unidadmedida.unidad_id,
    unidadmedida.unidad_nombre,
    unidadmedida.unidad_abreviatura,
    unidadmedida.unidad_fregistro,
    unidadmedida.unidad_estatus
FROM
	unidadmedida$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_USUARIO` ()   SELECT
    a.usuario_id,
    a.usuario_nombre,
    a.usuario_email,
    a.usuario_estatus,
    a.usuario_imagen,
    a.rol_id,
    a.persona_id,
    b.rol_nombre,
    CONCAT_WS(' ', c.persona_nombre, c.persona_apepat, c.persona_apemat) AS persona
FROM
    usuario a
JOIN
    rol b ON a.rol_id = b.rol_id
JOIN
    persona c ON a.persona_id = c.persona_id$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_LISTAR_VENTA` (IN `FECHAINICIO` DATE, IN `FECHAFIN` DATE)   SELECT
	usuario.usuario_nombre,
    venta.venta_id,
    venta.venta_tipocomprobante,
    venta.venta_seriecomprobante,
    venta.venta_numcomprobante,
    venta.venta_fecha,
    venta.venta_impuesto,
    venta.venta_total,
    venta.venta_estatus,
    venta.cliente_id,
    venta.usuario_id,
    CONCAT_WS(' ',persona.persona_nombre, persona.persona_apepat, persona.persona_apemat) AS cliente
FROM
	venta
INNER JOIN
	usuario
ON
	venta.usuario_id = usuario.usuario_id
INNER JOIN
	cliente
ON
	venta.cliente_id = cliente.cliente_id
INNER JOIN
	persona
ON
	cliente.persona_id = persona.persona_id
WHERE
	venta.venta_fecha BETWEEN FECHAINICIO AND FECHAFIN$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_REGISTRAR_CATEGORIA` (IN `CATEGORIA` VARCHAR(100))   BEGIN
DECLARE CANTIDAD INT;
SET @CANTIDAD:=(SELECT COUNT(*) FROM categoria WHERE categoria_nombre = CATEGORIA);
IF @CANTIDAD = 0 THEN
	INSERT INTO categoria(categoria_nombre,categoria_fregistro,categoria_estatus)VALUES(CATEGORIA,CURDATE(),'ACTIVO');
    SELECT 1;
ELSE
	SELECT 2;
END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_REGISTRAR_CLIENTE` (IN `NOMBRE` VARCHAR(100), IN `APEPAT` VARCHAR(50), IN `APEMAT` VARCHAR(50), IN `TIPODOCUMENTO` VARCHAR(11), IN `NUMERODOCUMENTO` VARCHAR(12), IN `SEXO` VARCHAR(10), IN `TELEFONO` VARCHAR(12))   BEGIN
    DECLARE CANTIDAD INT;
    SET @CANTIDAD := (SELECT COUNT(*) FROM persona WHERE persona_nrodocumento = NUMERODOCUMENTO);
    IF @CANTIDAD = 0 THEN
        INSERT INTO persona(persona_nombre, persona_apepat, persona_apemat, persona_nrodocumento, persona_tipodocumento,
                            persona_sexo, persona_telefono, persona_fregistro, persona_estatus)
        VALUES (NOMBRE, APEPAT, APEMAT, NUMERODOCUMENTO, TIPODOCUMENTO, SEXO, TELEFONO, CURDATE(), 'ACTIVO');
        INSERT INTO cliente(cliente_fregistro, cliente_estatus, persona_id)
        VALUES (CURDATE(), 'ACTIVO', LAST_INSERT_ID());
        SELECT 1;
    ELSE
        SELECT 2;
    END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_REGISTRAR_DETALLE_INGRESO` (IN `ID` INT, IN `PRODUCTO` INT, IN `CANTIDAD` DECIMAL(10,2), IN `PRECIO` DECIMAL(10,2))   BEGIN
INSERT INTO detalleingreso(detalleingreso_cantidad, detalleingreso_precio, detalleingreso_estatus, ingreso_id, producto_id)VALUES(CANTIDAD,PRECIO,'INGRESADO',ID,PRODUCTO);
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_REGISTRAR_DETALLE_VENTA` (IN `ID` INT, IN `PRODUCTO` INT, IN `CANTIDAD` DECIMAL(10,2), IN `PRECIO` DECIMAL(10,2))   BEGIN
INSERT INTO detalleventa(detalleventa_cantidad, detalleventa_precio, detalleventa_estatus, venta_id, producto_id)VALUES(CANTIDAD,PRECIO,'INGRESADO',ID,PRODUCTO);
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_REGISTRAR_INGRESO` (IN `TIPOCOMPROBANTE` VARCHAR(50), IN `SERIECOMPROBANTE` VARCHAR(20), IN `NUMEROCOMPROBANTE` VARCHAR(20), IN `PORCENTAJE` DECIMAL(4,2), IN `SUBTOTAL` DECIMAL(10,2), IN `IMPUESTO` DECIMAL(10,2), IN `TOTAL` DECIMAL(10,2), IN `IDPROVEEDOR` INT, IN `IDUSUARIO` INT)   BEGIN
    INSERT INTO ingreso (
        ingreso_tipocomprobante,
        ingreso_seriecomprobante,
        ingreso_numcomprobante,
        ingreso_fecha,
        ingreso_porcentaje,
        ingreso_subtotal,
        ingreso_impuesto,
        ingreso_total,
        ingreso_estatus,
        proveedor_id,
        usuario_id
    ) VALUES (
        TIPOCOMPROBANTE,
        SERIECOMPROBANTE,
        NUMEROCOMPROBANTE,
        CURDATE(),
        PORCENTAJE,
        SUBTOTAL,
        IMPUESTO,
        TOTAL,
        'INGRESADO',
        IDPROVEEDOR,
        IDUSUARIO
    );
    SELECT LAST_INSERT_ID();
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_REGISTRAR_PERSONA` (IN `NOMBRE` VARCHAR(100), IN `APEPAT` VARCHAR(50), IN `APEMAT` VARCHAR(50), IN `TIPODOCUMENTO` VARCHAR(11), IN `NUMERODOCUMENTO` VARCHAR(12), IN `SEXO` VARCHAR(10), IN `TELEFONO` VARCHAR(12))   BEGIN
    DECLARE CANTIDAD INT;
    SET @CANTIDAD := (SELECT COUNT(*) FROM persona WHERE persona_nrodocumento = NUMERODOCUMENTO);
    IF @CANTIDAD = 0 THEN
        INSERT INTO persona(persona_nombre, persona_apepat, persona_apemat, persona_nrodocumento, persona_tipodocumento,
                            persona_sexo, persona_telefono, persona_fregistro, persona_estatus)
        VALUES (NOMBRE, APEPAT, APEMAT, NUMERODOCUMENTO, TIPODOCUMENTO, SEXO, TELEFONO, CURDATE(), 'ACTIVO');
        SELECT 1;
    ELSE
        SELECT 2;
    END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_REGISTRAR_PRODUCTO` (IN `PRODUCTO` VARCHAR(255), IN `PRESENTACION` VARCHAR(255), IN `IDCATEGORIA` INT, IN `IDUNIDADMEDIDA` INT, IN `PRECIOVENTA` DECIMAL(10,2), IN `DESCRIPCION` VARCHAR(255), IN `RUTA` VARCHAR(255))   BEGIN
    DECLARE CANTIDAD INT;
    SET @CANTIDAD := (SELECT COUNT(*) FROM producto WHERE producto_nombre = PRODUCTO AND producto_presentacion = PRESENTACION);

    IF @CANTIDAD = 0 THEN
        INSERT INTO producto (
            producto_nombre,
            producto_presentacion,
            producto_descripcion,
            producto_stock,
            producto_foto,
            producto_precioventa,
            producto_estatus,
            categoria_id,
            unidad_id
        )
        VALUES (
            PRODUCTO,
            PRESENTACION,
            DESCRIPCION,
            0,
            RUTA,
            PRECIOVENTA,
            'ACTIVO', -- Asumo que este es el valor para producto_estatus
            IDCATEGORIA,
            IDUNIDADMEDIDA
        );
        SELECT 1;
    ELSE
        SELECT 2;
    END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_REGISTRAR_PROVEEDOR` (IN `NOMBRE` VARCHAR(100), IN `APEPAT` VARCHAR(50), IN `APEMAT` VARCHAR(50), IN `RAZONSOCIAL` VARCHAR(255), IN `NOMCONTACTO` VARCHAR(255), IN `NUMCONTACTO` VARCHAR(12), IN `TIPODOCUMENTO` VARCHAR(11), IN `NUMERODOCUMENTO` VARCHAR(50), IN `SEXO` VARCHAR(10), IN `TELEFONO` VARCHAR(12))   BEGIN
    DECLARE CANTIDAD INT;
    SET @CANTIDAD := (SELECT COUNT(*) FROM persona WHERE persona_nrodocumento = NUMERODOCUMENTO AND persona_tipodocumento = 'RUC');
    IF @CANTIDAD = 0 THEN
        INSERT INTO persona(persona_nombre, persona_apepat, persona_apemat, persona_nrodocumento, persona_tipodocumento,
                            persona_sexo, persona_telefono, persona_fregistro, persona_estatus)
        VALUES (NOMBRE, APEPAT, APEMAT, NUMERODOCUMENTO, TIPODOCUMENTO, SEXO, TELEFONO, CURDATE(), 'ACTIVO');
        INSERT INTO proveedor(proveedor_razonsocial, proveedor_numcontacto, proveedor_contacto, proveedor_estatus, persona_id)
        VALUES (RAZONSOCIAL, NUMCONTACTO, NOMCONTACTO, 'ACTIVO', LAST_INSERT_ID());
        SELECT 1;
    ELSE
        SELECT 2;
    END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_REGISTRAR_ROL` (IN `ROL` VARCHAR(15))   BEGIN
DECLARE CANTIDAD INT;
SET @CANTIDAD:=(SELECT COUNT(*) FROM rol WHERE rol_nombre = ROL);
IF @CANTIDAD = 0 THEN
	INSERT INTO rol(rol_nombre,rol_feregistro,rol_estatus)VALUES(ROL,CURDATE(),'ACTIVO');
    SELECT 1;
ELSE
	SELECT 2;
END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_REGISTRAR_UNIDADMEDIDA` (IN `UNIDADMEDIDA` VARCHAR(100), IN `UNIDADMEDIDAABREVIATURA` VARCHAR(20))   BEGIN
DECLARE CANTIDAD INT;
SET @CANTIDAD:=(SELECT COUNT(*) FROM unidadmedida WHERE unidad_nombre = UNIDADMEDIDA);
IF @CANTIDAD = 0 THEN
	INSERT INTO unidadmedida(unidad_nombre,unidad_abreviatura,unidad_fregistro,unidad_estatus)VALUES(UNIDADMEDIDA,UNIDADMEDIDAABREVIATURA,CURDATE(),'ACTIVO');
    SELECT 1;
ELSE
	SELECT 2;
END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_REGISTRAR_USUARIO` (IN `USUARIO` VARCHAR(15), IN `PASSWORD` VARCHAR(250), IN `EMAIL` VARCHAR(250), IN `IDPERSONA` INT, IN `IDROL` INT, IN `RUTA` VARCHAR(250))   BEGIN
DECLARE CANTIDAD INT;
SET @CANTIDAD:=(SELECT COUNT(*) FROM usuario WHERE usuario_nombre = USUARIO OR usuario_email = EMAIL);
IF @CANTIDAD = 0 THEN
	INSERT INTO usuario(usuario_nombre,usuario_password,usuario_email,persona_id,rol_id,usuario_imagen,usuario_intento,usuario_estatus)VALUES(USUARIO,PASSWORD,EMAIL,IDPERSONA,IDROL,RUTA,1,'ACTIVO');
    SELECT 1;
ELSE
	SELECT 2;
END IF;
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_REGISTRAR_VENTA` (IN `TIPOCOMPROBANTE` VARCHAR(50), IN `SERIECOMPROBANTE` VARCHAR(20), IN `NUMEROCOMPROBANTE` VARCHAR(20), IN `PORCENTAJE` DECIMAL(4,2), IN `SUBTOTAL` DECIMAL(10,2), IN `IMPUESTO` DECIMAL(10,2), IN `TOTAL` DECIMAL(10,2), IN `IDCLIENTE` INT, IN `IDUSUARIO` INT)   BEGIN
    INSERT INTO venta (
        venta_tipocomprobante,
        venta_seriecomprobante,
        venta_numcomprobante,
        venta_fecha,
        venta_porcentaje,
        venta_subtotal,
        venta_impuesto,
        venta_total,
        venta_estatus,
        cliente_id,
        usuario_id
    ) VALUES (
        TIPOCOMPROBANTE,
        SERIECOMPROBANTE,
        NUMEROCOMPROBANTE,
        CURDATE(),
        PORCENTAJE,
        SUBTOTAL,
        IMPUESTO,
        TOTAL,
        'INGRESADO',
        IDCLIENTE,
        IDUSUARIO
    );
    SELECT LAST_INSERT_ID();
END$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_TRAER_DATOS_INGRESOS_GRAFICO` (IN `FECHAINICIO` DATE, IN `FECHAFIN` DATE)   SELECT
    producto.producto_nombre,
    SUM(detalleingreso.detalleingreso_cantidad) AS total_cantidad
FROM
    detalleingreso
INNER JOIN
    producto ON detalleingreso.producto_id = producto.producto_id
INNER JOIN
    ingreso ON detalleingreso.ingreso_id = ingreso.ingreso_id
WHERE
	detalleingreso.detalleingreso_estatus = 'INGRESADO'
AND
    ingreso.ingreso_fecha BETWEEN FECHAINICIO AND FECHAFIN
GROUP BY
    producto.producto_nombre
ORDER BY
    total_cantidad DESC
LIMIT 5$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_TRAER_DATOS_USUARIO` (IN `IDUSUARIO` INT)   SELECT
    a.usuario_id,
    a.usuario_nombre,
    a.usuario_password,
    a.usuario_email,
    a.usuario_intento,
    a.usuario_estatus,
    a.rol_id,
    a.usuario_imagen,
    b.rol_nombre,
    c.persona_nombre,
    c.persona_apepat,
    c.persona_apemat,
    c.persona_nrodocumento,
    c.persona_tipodocumento,
    c.persona_sexo,
    c.persona_telefono,
    c.persona_fregistro
FROM
    usuario a
JOIN
    rol b ON a.rol_id = b.rol_id
JOIN
    persona c ON a.persona_id = c.persona_id
WHERE
	a.usuario_id = IDUSUARIO$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_TRAER_DATOS_VENTAS_GRAFICO` (IN `FECHAINICIO` DATE, IN `FECHAFIN` DATE)   SELECT
    producto.producto_nombre,
    SUM(detalleventa.detalleventa_cantidad) AS total_cantidad
FROM
    detalleventa
INNER JOIN
    producto ON detalleventa.producto_id = producto.producto_id
INNER JOIN
    venta ON detalleventa.venta_id = venta.venta_id
WHERE
	detalleventa.detalleventa_estatus = 'INGRESADO'
AND
    venta.venta_fecha BETWEEN FECHAINICIO AND FECHAFIN
GROUP BY
    producto.producto_nombre
ORDER BY
    total_cantidad DESC
LIMIT 5$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_TRAER_DATOS_WIDGETS` (IN `FECHAINICIO` DATE, IN `FECHAFIN` DATE)   SELECT
    COALESCE(SUM(venta.venta_total), 0) AS suma_venta_total,
    (SELECT
         COALESCE(SUM(ingreso.ingreso_total), 0)
    FROM
        ingreso
    WHERE
        ingreso.ingreso_estatus = 'INGRESADO'
    AND
        ingreso.ingreso_fecha BETWEEN FECHAINICIO AND FECHAFIN
    ) AS suma_ingreso_total,
    (SELECT
         COUNT(*)
    FROM
        venta
    WHERE
        venta.venta_estatus = 'INGRESADO'
    AND
        venta.venta_fecha BETWEEN FECHAINICIO AND FECHAFIN
    ) AS ventas_realizadas,
    (SELECT
         COUNT(*)
    FROM
        ingreso
    WHERE
        ingreso.ingreso_estatus = 'INGRESADO'
    AND
        ingreso.ingreso_fecha BETWEEN FECHAINICIO AND FECHAFIN
    ) AS ingresos_realizados
FROM
    venta
WHERE
    venta.venta_estatus = 'INGRESADO'
AND
    venta.venta_fecha BETWEEN FECHAINICIO AND FECHAFIN$$

CREATE DEFINER=`fabrica_usr`@`%` PROCEDURE `SP_VERIFICAR_USUARIO` (IN `USUARIO` VARCHAR(15))   SELECT * FROM usuario WHERE usuario_nombre = USUARIO$$

DELIMITER ;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categoria`
--

CREATE TABLE `categoria` (
  `categoria_id` int(11) NOT NULL,
  `categoria_nombre` varchar(150) NOT NULL,
  `categoria_fregistro` date NOT NULL,
  `categoria_estatus` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_spanish_ci ROW_FORMAT=DYNAMIC;

--
-- Volcado de datos para la tabla `categoria`
--

INSERT INTO `categoria` (`categoria_id`, `categoria_nombre`, `categoria_fregistro`, `categoria_estatus`) VALUES
(3, 'GORRAS', '2025-04-03', 'ACTIVO'),
(4, 'CAMISETAS', '2025-04-03', 'ACTIVO'),
(5, 'PULSERAS', '2025-04-03', 'ACTIVO'),
(6, 'JERSEY', '2025-04-03', 'ACTIVO'),
(7, 'CANGUROS', '2025-04-03', 'ACTIVO'),
(8, 'BUFF', '2025-04-03', 'ACTIVO'),
(9, 'GUANTES', '2025-04-03', 'ACTIVO'),
(10, 'PECHERAS', '2025-04-03', 'ACTIVO'),
(11, 'CASCOS', '2025-04-03', 'ACTIVO'),
(12, 'CHOMPAS', '2025-04-03', 'ACTIVO'),
(13, 'TRAJES', '2025-04-03', 'ACTIVO'),
(14, 'PRUEBA', '2025-04-05', 'ACTIVO');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cliente`
--

CREATE TABLE `cliente` (
  `cliente_id` int(11) NOT NULL,
  `cliente_fregistro` date NOT NULL,
  `cliente_estatus` varchar(10) NOT NULL,
  `persona_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_spanish_ci ROW_FORMAT=DYNAMIC;

--
-- Volcado de datos para la tabla `cliente`
--

INSERT INTO `cliente` (`cliente_id`, `cliente_fregistro`, `cliente_estatus`, `persona_id`) VALUES
(6, '2025-04-05', 'ACTIVO', 19);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalleingreso`
--

CREATE TABLE `detalleingreso` (
  `detalleingreso_id` int(11) NOT NULL,
  `detalleingreso_cantidad` decimal(10,0) NOT NULL,
  `detalleingreso_precio` decimal(10,2) NOT NULL,
  `detalleingreso_estatus` varchar(10) NOT NULL,
  `ingreso_id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_spanish_ci ROW_FORMAT=DYNAMIC;

--
-- Volcado de datos para la tabla `detalleingreso`
--

INSERT INTO `detalleingreso` (`detalleingreso_id`, `detalleingreso_cantidad`, `detalleingreso_precio`, `detalleingreso_estatus`, `ingreso_id`, `producto_id`) VALUES
(10, 10, 25.00, 'INGRESADO', 10, 18),
(11, 5, 15.00, 'INGRESADO', 10, 19),
(12, 7, 30.00, 'INGRESADO', 11, 24),
(13, 10, 35.00, 'INGRESADO', 11, 23),
(14, 15, 3.00, 'INGRESADO', 11, 20),
(15, 3, 30.00, 'INGRESADO', 12, 24),
(16, 10, 20.00, 'INGRESADO', 13, 21);

--
-- Disparadores `detalleingreso`
--
DELIMITER $$
CREATE TRIGGER `TR_ACTUALIZAR_STOCK_INGRESO` BEFORE INSERT ON `detalleingreso` FOR EACH ROW BEGIN
DECLARE STOCKACTUAL INT;
SET @STOCKACTUAL:=(SELECT producto_stock FROM producto WHERE producto_id = new.producto_id);
UPDATE producto SET
	producto_stock = @STOCKACTUAL + new.detalleingreso_cantidad
WHERE
	producto_id = new.producto_id;
END
$$
DELIMITER ;



--
-- Estructura de tabla para la tabla `detalleticket`
--

CREATE TABLE `detalleticket` (
  `detalleticket_id` int(11) NOT NULL,
  `ticket_id` int(11) DEFAULT NULL,
  `producto_id` int(11) DEFAULT NULL,
  `nombre_producto` varchar(255) NOT NULL,
  `precio` decimal(10,2) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `talla` varchar(50) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `detalleticket`
--

INSERT INTO `detalleticket` (`detalleticket_id`, `ticket_id`, `producto_id`, `nombre_producto`, `precio`, `cantidad`, `talla`, `subtotal`) VALUES
(8, 4, 24, 'CASCOS HRO CROSS', 40.00, 3, 'Talla S', 120.00),
(9, 5, 24, 'CASCOS HRO CROSS', 40.00, 2, 'Talla S', 80.00),
(10, 5, 23, 'CASCOS FOX PUMA TLD', 40.00, 3, 'Talla M', 120.00),
(11, 6, 19, 'GORRA FOX JEAN ', 20.00, 1, 'Talla S', 20.00),
(12, 6, 18, 'CAMISETA HONDA REDBULL', 30.00, 1, 'Talla L', 30.00),
(13, 7, 24, 'CASCOS HRO CROSS', 40.00, 1, 'Talla S', 40.00),
(14, 8, 24, 'CASCOS HRO CROSS', 46.00, 3, 'Talla XS', 138.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalleventa`
--

CREATE TABLE `detalleventa` (
  `detalleventa_id` int(11) NOT NULL,
  `detalleventa_cantidad` decimal(10,0) NOT NULL,
  `detalleventa_precio` decimal(10,0) NOT NULL,
  `detalleventa_estatus` varchar(10) NOT NULL,
  `venta_id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_spanish_ci ROW_FORMAT=DYNAMIC;


-- Volcado de datos para la tabla `detalleventa`
--

INSERT INTO `detalleventa` (`detalleventa_id`, `detalleventa_cantidad`, `detalleventa_precio`, `detalleventa_estatus`, `venta_id`, `producto_id`) VALUES
(10, 3, 5, 'INGRESADO', 7, 20),
(11, 5, 35, 'INGRESADO', 8, 21);

--
-- Disparadores `detalleventa`
--
DELIMITER $$
CREATE TRIGGER `TR_ACTUALIZAR_STOCK_VENTA` BEFORE INSERT ON `detalleventa` FOR EACH ROW BEGIN
DECLARE STOCKACTUAL INT;
SET @STOCKACTUAL:=(SELECT producto_stock FROM producto WHERE producto_id = new.producto_id);
UPDATE producto SET
	producto_stock = @STOCKACTUAL - new.detalleventa_cantidad
WHERE
	producto_id = new.producto_id;
END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ingreso`
--

CREATE TABLE `ingreso` (
  `ingreso_id` int(11) NOT NULL,
  `ingreso_tipocomprobante` varchar(50) NOT NULL,
  `ingreso_seriecomprobante` varchar(20) NOT NULL,
  `ingreso_numcomprobante` varchar(20) NOT NULL,
  `ingreso_fecha` date NOT NULL,
  `ingreso_porcentaje` decimal(4,2) NOT NULL,
  `ingreso_subtotal` decimal(10,2) NOT NULL,
  `ingreso_impuesto` decimal(10,2) NOT NULL,
  `ingreso_total` decimal(10,2) NOT NULL,
  `ingreso_estatus` varchar(10) NOT NULL,
  `proveedor_id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_spanish_ci ROW_FORMAT=DYNAMIC;

--
-- Volcado de datos para la tabla `ingreso`
--

INSERT INTO `ingreso` (`ingreso_id`, `ingreso_tipocomprobante`, `ingreso_seriecomprobante`, `ingreso_numcomprobante`, `ingreso_fecha`, `ingreso_porcentaje`, `ingreso_subtotal`, `ingreso_impuesto`, `ingreso_total`, `ingreso_estatus`, `proveedor_id`, `usuario_id`) VALUES
(10, 'FACTURA', 'FAC', '20250405-15-910', '2025-04-05', 15.00, 325.00, 48.75, 373.75, 'INGRESADO', 5, 14),
(11, 'FACTURA', 'FAC', '20250405-12-772', '2025-04-05', 15.00, 605.00, 90.75, 695.75, 'INGRESADO', 5, 14),
(12, 'FACTURA', 'FAC', '20250405-20-744', '2025-04-05', 15.00, 90.00, 13.50, 103.50, 'INGRESADO', 5, 14),
(13, 'FACTURA', 'FAC', '20250408-25-939', '2025-04-08', 15.00, 200.00, 30.00, 230.00, 'INGRESADO', 5, 14);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `persona`
--

CREATE TABLE `persona` (
  `persona_id` int(11) NOT NULL,
  `persona_nombre` varchar(100) NOT NULL,
  `persona_apepat` varchar(50) NOT NULL,
  `persona_apemat` varchar(50) NOT NULL,
  `persona_nrodocumento` varchar(50) NOT NULL,
  `persona_tipodocumento` varchar(10) NOT NULL,
  `persona_sexo` varchar(10) NOT NULL,
  `persona_telefono` varchar(12) NOT NULL,
  `persona_fregistro` date NOT NULL,
  `persona_estatus` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_spanish_ci ROW_FORMAT=DYNAMIC;

--
-- Volcado de datos para la tabla `persona`
--

INSERT INTO `persona` (`persona_id`, `persona_nombre`, `persona_apepat`, `persona_apemat`, `persona_nrodocumento`, `persona_tipodocumento`, `persona_sexo`, `persona_telefono`, `persona_fregistro`, `persona_estatus`) VALUES
(1, 'TATIANA MARIBEL', 'GUARNIZO', 'PROANO', '1718882689001', 'RUC', 'FEMENINO', '0988699655', '2024-01-11', 'ACTIVO'),
(19, 'MARCELO', 'RAMOS', 'RIVAS', '2350098765', 'CEDULA', 'MASCULINO', '0987648374', '2025-04-05', 'ACTIVO'),
(20, 'FAZZILLA', 'MACAS', 'GUAMAN', '2350091524', 'RUC', 'MASCULINO', '0987654321', '2025-04-05', 'ACTIVO');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `producto`
--

CREATE TABLE `producto` (
  `producto_id` int(11) NOT NULL,
  `producto_nombre` varchar(255) NOT NULL,
  `producto_presentacion` varchar(255) NOT NULL,
  `producto_descripcion` varchar(255) DEFAULT NULL,
  `producto_stock` decimal(10,0) NOT NULL,
  `producto_foto` varchar(255) NOT NULL,
  `producto_precioventa` decimal(10,2) NOT NULL,
  `producto_estatus` varchar(10) NOT NULL,
  `producto_fecha` datetime DEFAULT current_timestamp(),
  `categoria_id` int(11) NOT NULL,
  `unidad_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_spanish_ci ROW_FORMAT=DYNAMIC;

--
-- Volcado de datos para la tabla `producto`
--

INSERT INTO `producto` (`producto_id`, `producto_nombre`, `producto_presentacion`, `producto_descripcion`, `producto_stock`, `producto_foto`, `producto_precioventa`, `producto_estatus`, `producto_fecha`, `categoria_id`, `unidad_id`) VALUES
(18, 'CAMISETA HONDA REDBULL', 'HONDA', 'La Camiseta Honda Red Bull combina el espíritu de la velocidad y la adrenalina con un diseño deportivo y llamativo. Fabricada con materiales cómodos y duraderos, es ideal para los fanáticos.', 10, 'IMG54202515263.jpg', 30.00, 'ACTIVO', '2025-04-05 15:26:06', 4, 6),
(19, 'GORRA FOX JEAN ', 'MAR', 'Gorra Fox de mezclilla tipo jean, con diseño moderno y resistente.\r\nCuenta con visera curva, paneles transpirables y ajuste trasero tipo snapback.\r\nIdeal para uso diario o actividades al aire libre con estilo urbano.', 5, 'IMG54202515273.jpg', 20.00, 'ACTIVO', '2025-04-05 15:27:06', 3, 6),
(20, 'PULSERA MOTO RX', 'RX', 'Pulsera Moto RX de diseño deportivo y robusto, inspirada en el mundo del motociclismo.\r\nFabricada con materiales resistentes como silicona y acero inoxidable.\r\nPerfecta para complementar tu estilo aventurero con un toque audaz.', 12, 'IMG542025152744.jpg', 5.00, 'ACTIVO', '2025-04-05 15:27:47', 5, 6),
(21, 'JERSEY FOX RED', 'RED', 'Jersey Fox Red de alto rendimiento, diseñado para motocross y deportes extremos.\r\nConfeccionado en tela transpirable y de secado rápido para mayor comodidad.\r\nSu diseño ergonómico y ajuste ligero brindan máxima libertad de movimiento.', 5, 'IMG542025152823.jpg', 35.00, 'ACTIVO', '2025-04-05 15:28:26', 6, 6),
(22, 'JERSEY FOX ORANGE', 'ORANGE', 'Jersey Fox Orange, ideal para motocross y deportes de alto impacto.\r\nFabricado con materiales ligeros y transpirables para mayor confort y ventilación.\r\nDiseño ergonómico con gráficos vibrantes que resaltan en cualquier terreno.', 0, 'IMG542025152852.jpg', 35.00, 'ACTIVO', '2025-04-05 15:28:54', 6, 6),
(23, 'CASCOS FOX PUMA TLD', 'TLD', 'Cascos Fox, TLD y Fly, diseñados para ofrecer máxima protección en motocross y deportes extremos.\r\nConstrucción ligera con ventilación avanzada y acolchado interior cómodo.\r\nCombinan estilo agresivo, seguridad certificada y alto rendimiento en cada ruta.', 10, 'IMG542025152939.jpg', 40.00, 'ACTIVO', '2025-04-05 15:29:41', 11, 6),
(24, 'CASCOS HRO CROSS', 'HRO', 'Cascos HRO Cross, diseñados para los amantes del motocross y la aventura off-road.\r\nCuentan con calota resistente, interior acolchado y sistema de ventilación eficiente.\r\nOfrecen un equilibrio ideal entre seguridad, confort y estilo deportivo.', 10, 'IMG542025153012.jpg', 40.00, 'ACTIVO', '2025-04-05 15:30:15', 11, 6),
(25, 'JERSEY MONSTER BLACK', 'MONSTER', 'Jersey Monster Black, con diseño agresivo y moderno inspirado en la marca Monster Energy.\r\nFabricado en materiales ligeros y transpirables, ideales para motocross o deportes extremos.\r\nCon gráficos impactantes y ajuste ergonómico para máxima comodidad y r', 0, 'IMG542025153044.jpg', 45.00, 'ACTIVO', '2025-04-05 15:30:47', 6, 6),
(26, 'TRAJES FOX FOSFORESCENTES VERDE', 'FOSFORESCENTES ', 'Trajes Fox fosforescentes, diseñados para destacar en condiciones de poca visibilidad.\r\nFabricados con materiales resistentes y cómodos, ideales para motocross y deportes extremos.\r\nCon detalles reflectantes que mejoran la seguridad y visibilidad.', 0, 'IMG542025153136.jpg', 55.00, 'ACTIVO', '2025-04-05 15:31:39', 13, 6);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `proveedor`
--

CREATE TABLE `proveedor` (
  `proveedor_id` int(11) NOT NULL,
  `proveedor_razonsocial` varchar(255) NOT NULL,
  `proveedor_numcontacto` varchar(50) NOT NULL,
  `proveedor_contacto` varchar(255) NOT NULL,
  `proveedor_estatus` varchar(10) NOT NULL,
  `persona_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_spanish_ci ROW_FORMAT=DYNAMIC;

--
-- Volcado de datos para la tabla `proveedor`
--

INSERT INTO `proveedor` (`proveedor_id`, `proveedor_razonsocial`, `proveedor_numcontacto`, `proveedor_contacto`, `proveedor_estatus`, `persona_id`) VALUES
(5, 'FAZZILLA SA', '0987654321', 'JUAN', 'ACTIVO', 20);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `reportes`
--

CREATE TABLE `reportes` (
  `reporte_id` int(11) NOT NULL,
  `reporte_modulo` varchar(50) NOT NULL,
  `reporte_tipo` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `reportes`
--

INSERT INTO `reportes` (`reporte_id`, `reporte_modulo`, `reporte_tipo`) VALUES
(1, 'CLIENTES', 'LISTADO'),
(2, 'PROVEEDORES', 'LISTADO'),
(3, 'PRODUCTOS', 'LISTADO'),
(4, 'PRODUCTOS', 'MAS VENDIDOS');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `rol`
--

CREATE TABLE `rol` (
  `rol_id` int(11) NOT NULL,
  `rol_nombre` varchar(50) NOT NULL,
  `rol_estatus` varchar(10) NOT NULL,
  `rol_feregistro` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_spanish_ci ROW_FORMAT=DYNAMIC;

--
-- Volcado de datos para la tabla `rol`
--

INSERT INTO `rol` (`rol_id`, `rol_nombre`, `rol_estatus`, `rol_feregistro`) VALUES
(1, 'ADMINISTRADOR', 'ACTIVO', '2024-01-11'),
(3, 'CAJERO', 'ACTIVO', '2024-01-14');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ticket`
--

CREATE TABLE `ticket` (
  `ticket_id` int(11) NOT NULL,
  `nombres_cliente` varchar(100) NOT NULL,
  `apellidos_cliente` varchar(100) NOT NULL,
  `cedula_cliente` varchar(20) NOT NULL,
  `telefono_cliente` varchar(20) NOT NULL,
  `metodo_envio` varchar(50) NOT NULL,
  `forma_pago` varchar(50) NOT NULL,
  `nro_ticket` varchar(50) NOT NULL,
  `fecha_registro` datetime NOT NULL,
  `total_pedido` decimal(10,2) NOT NULL,
  `estado` varchar(25) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `ticket`
--

INSERT INTO `ticket` (`ticket_id`, `nombres_cliente`, `apellidos_cliente`, `cedula_cliente`, `telefono_cliente`, `metodo_envio`, `forma_pago`, `nro_ticket`, `fecha_registro`, `total_pedido`, `estado`) VALUES
(4, 'FRANCISCO', 'RIVAS', '1309876543', '0987654321', 'ENVIO', 'TRANSFERENCIA', 'FILFP7KGI', '2025-04-05 15:36:12', 120.00, 'ACTIVO'),
(5, 'FRANCISCO', 'RIVAS', '1234567890', '0987654321', 'LOCAL', 'EFECTIVO', 'OV1TITDYZ', '2025-04-05 15:39:53', 200.00, 'ACTIVO'),
(6, 'YAREXI', 'CHAVARRIA', '1724507312', '0988087621', 'ENVIO', 'TRANSFERENCIA', 'C3D3W7GJH', '2025-04-07 11:09:52', 50.00, 'ACTIVO'),
(7, 'YAREXI', 'CHAVARRIA', '1724507312', '0988087621', 'ENVIO', 'TRANSFERENCIA', 'OP5QQVV90', '2025-04-08 11:21:00', 40.00, 'ANULADO'),
(8, 'CARLOS', 'MACIAS', '1234567890', '0987654321', 'ENVIO', 'TRANSFERENCIA', '9XGN7M4MH', '2025-04-08 13:48:18', 138.00, 'ACTIVO');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `unidadmedida`
--

CREATE TABLE `unidadmedida` (
  `unidad_id` int(11) NOT NULL,
  `unidad_nombre` varchar(100) NOT NULL,
  `unidad_abreviatura` varchar(20) NOT NULL,
  `unidad_fregistro` date NOT NULL,
  `unidad_estatus` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_spanish_ci ROW_FORMAT=DYNAMIC;

--
-- Volcado de datos para la tabla `unidadmedida`
--

INSERT INTO `unidadmedida` (`unidad_id`, `unidad_nombre`, `unidad_abreviatura`, `unidad_fregistro`, `unidad_estatus`) VALUES
(6, 'UNIDAD', 'U', '2025-04-03', 'ACTIVO'),
(7, 'KILOGRAMO', 'KG', '2025-04-03', 'ACTIVO'),
(8, 'PESO', 'P', '2025-04-05', 'ACTIVO');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuario`
--

CREATE TABLE `usuario` (
  `usuario_id` int(11) NOT NULL,
  `usuario_nombre` varchar(15) NOT NULL,
  `usuario_password` varchar(250) NOT NULL,
  `usuario_email` varchar(250) NOT NULL,
  `usuario_intento` int(11) NOT NULL,
  `usuario_estatus` varchar(10) NOT NULL,
  `usuario_imagen` varchar(250) NOT NULL,
  `rol_id` int(11) NOT NULL,
  `persona_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_spanish_ci ROW_FORMAT=DYNAMIC;

--
-- Volcado de datos para la tabla `usuario`
--

INSERT INTO `usuario` (`usuario_id`, `usuario_nombre`, `usuario_password`, `usuario_email`, `usuario_intento`, `usuario_estatus`, `usuario_imagen`, `rol_id`, `persona_id`) VALUES
(14, 'fabrica_pilotos', '$2y$10$yieUdRUlX3.zR5wIEZeMiebeQSw9236P2hwUb9UoW/6qztE5nwJ.W', 'tatianita92@hotmail.es', 1, 'ACTIVO', 'IMG442025151950.png', 1, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `venta`
--

CREATE TABLE `venta` (
  `venta_id` int(11) NOT NULL,
  `venta_tipocomprobante` varchar(50) NOT NULL,
  `venta_seriecomprobante` varchar(20) NOT NULL,
  `venta_numcomprobante` varchar(20) NOT NULL,
  `venta_fecha` date NOT NULL,
  `venta_porcentaje` decimal(4,2) NOT NULL,
  `venta_subtotal` decimal(10,2) NOT NULL,
  `venta_impuesto` decimal(10,2) NOT NULL,
  `venta_total` decimal(10,2) NOT NULL,
  `venta_estatus` varchar(10) NOT NULL,
  `cliente_id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_spanish_ci ROW_FORMAT=DYNAMIC;

--
-- Volcado de datos para la tabla `venta`
--

INSERT INTO `venta` (`venta_id`, `venta_tipocomprobante`, `venta_seriecomprobante`, `venta_numcomprobante`, `venta_fecha`, `venta_porcentaje`, `venta_subtotal`, `venta_impuesto`, `venta_total`, `venta_estatus`, `cliente_id`, `usuario_id`) VALUES
(7, 'FACTURA', 'FAC', '20250405-29-883', '2025-04-05', 15.00, 15.00, 2.25, 17.25, 'INGRESADO', 6, 14),
(8, 'FACTURA', 'FAC', '20250408-25-735', '2025-04-08', 15.00, 175.00, 26.25, 201.25, 'INGRESADO', 6, 14);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categoria`
--
ALTER TABLE `categoria`
  ADD PRIMARY KEY (`categoria_id`) USING BTREE;

--
-- Indices de la tabla `cliente`
--
ALTER TABLE `cliente`
  ADD PRIMARY KEY (`cliente_id`) USING BTREE,
  ADD KEY `fk_cliente_persona` (`persona_id`) USING BTREE;

--
-- Indices de la tabla `detalleingreso`
--
ALTER TABLE `detalleingreso`
  ADD PRIMARY KEY (`detalleingreso_id`) USING BTREE,
  ADD KEY `fk_detalleingreso_ingreso` (`ingreso_id`) USING BTREE,
  ADD KEY `fk_detalleingreso_producto` (`producto_id`) USING BTREE;

--
-- Indices de la tabla `detalleticket`
--
ALTER TABLE `detalleticket`
  ADD PRIMARY KEY (`detalleticket_id`),
  ADD KEY `ticket_id` (`ticket_id`),
  ADD KEY `producto_id` (`producto_id`);

--
-- Indices de la tabla `detalleventa`
--
ALTER TABLE `detalleventa`
  ADD PRIMARY KEY (`detalleventa_id`) USING BTREE,
  ADD KEY `fk_detalleventa_venta` (`venta_id`) USING BTREE,
  ADD KEY `fk_detalleventa_producto` (`producto_id`) USING BTREE;

--
-- Indices de la tabla `ingreso`
--
ALTER TABLE `ingreso`
  ADD PRIMARY KEY (`ingreso_id`) USING BTREE,
  ADD KEY `fk_ingreso_proveedor` (`proveedor_id`) USING BTREE,
  ADD KEY `fk_ingreso_usuario` (`usuario_id`) USING BTREE;

--
-- Indices de la tabla `persona`
--
ALTER TABLE `persona`
  ADD PRIMARY KEY (`persona_id`) USING BTREE;

--
-- Indices de la tabla `producto`
--
ALTER TABLE `producto`
  ADD PRIMARY KEY (`producto_id`) USING BTREE,
  ADD KEY `fk_producto_categoria` (`categoria_id`) USING BTREE,
  ADD KEY `fk_producto_unidadmedida` (`unidad_id`) USING BTREE;

--
-- Indices de la tabla `proveedor`
--
ALTER TABLE `proveedor`
  ADD PRIMARY KEY (`proveedor_id`) USING BTREE,
  ADD KEY `fk_proveedor_persona` (`persona_id`) USING BTREE;

--
-- Indices de la tabla `reportes`
--
ALTER TABLE `reportes`
  ADD PRIMARY KEY (`reporte_id`);

--
-- Indices de la tabla `rol`
--
ALTER TABLE `rol`
  ADD PRIMARY KEY (`rol_id`) USING BTREE;

--
-- Indices de la tabla `ticket`
--
ALTER TABLE `ticket`
  ADD PRIMARY KEY (`ticket_id`),
  ADD UNIQUE KEY `nro_ticket` (`nro_ticket`);

--
-- Indices de la tabla `unidadmedida`
--
ALTER TABLE `unidadmedida`
  ADD PRIMARY KEY (`unidad_id`) USING BTREE;

--
-- Indices de la tabla `usuario`
--
ALTER TABLE `usuario`
  ADD PRIMARY KEY (`usuario_id`) USING BTREE,
  ADD UNIQUE KEY `uk_usuario_nombre_email` (`usuario_nombre`,`usuario_email`) USING BTREE,
  ADD KEY `fk_usuario_rol` (`rol_id`) USING BTREE,
  ADD KEY `fk_usuario_persona` (`persona_id`) USING BTREE;

--
-- Indices de la tabla `venta`
--
ALTER TABLE `venta`
  ADD PRIMARY KEY (`venta_id`) USING BTREE,
  ADD KEY `fk_venta_cliente` (`cliente_id`) USING BTREE,
  ADD KEY `fk_venta_usuario` (`usuario_id`) USING BTREE;

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categoria`
--
ALTER TABLE `categoria`
  MODIFY `categoria_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT de la tabla `cliente`
--
ALTER TABLE `cliente`
  MODIFY `cliente_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `detalleingreso`
--
ALTER TABLE `detalleingreso`
  MODIFY `detalleingreso_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT de la tabla `detalleticket`
--
ALTER TABLE `detalleticket`
  MODIFY `detalleticket_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT de la tabla `detalleventa`
--
ALTER TABLE `detalleventa`
  MODIFY `detalleventa_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `ingreso`
--
ALTER TABLE `ingreso`
  MODIFY `ingreso_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT de la tabla `persona`
--
ALTER TABLE `persona`
  MODIFY `persona_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT de la tabla `producto`
--
ALTER TABLE `producto`
  MODIFY `producto_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT de la tabla `proveedor`
--
ALTER TABLE `proveedor`
  MODIFY `proveedor_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `reportes`
--
ALTER TABLE `reportes`
  MODIFY `reporte_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `rol`
--
ALTER TABLE `rol`
  MODIFY `rol_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `ticket`
--
ALTER TABLE `ticket`
  MODIFY `ticket_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `unidadmedida`
--
ALTER TABLE `unidadmedida`
  MODIFY `unidad_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `usuario`
--
ALTER TABLE `usuario`
  MODIFY `usuario_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT de la tabla `venta`
--
ALTER TABLE `venta`
  MODIFY `venta_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `cliente`
--
ALTER TABLE `cliente`
  ADD CONSTRAINT `fk_cliente_persona` FOREIGN KEY (`persona_id`) REFERENCES `persona` (`persona_id`);

--
-- Filtros para la tabla `detalleingreso`
--
ALTER TABLE `detalleingreso`
  ADD CONSTRAINT `fk_detalleingreso_ingreso` FOREIGN KEY (`ingreso_id`) REFERENCES `ingreso` (`ingreso_id`),
  ADD CONSTRAINT `fk_detalleingreso_producto` FOREIGN KEY (`producto_id`) REFERENCES `producto` (`producto_id`);

--
-- Filtros para la tabla `detalleticket`
--
ALTER TABLE `detalleticket`
  ADD CONSTRAINT `detalleticket_ibfk_1` FOREIGN KEY (`ticket_id`) REFERENCES `ticket` (`ticket_id`),
  ADD CONSTRAINT `detalleticket_ibfk_2` FOREIGN KEY (`producto_id`) REFERENCES `producto` (`producto_id`);

--
-- Filtros para la tabla `detalleventa`
--
ALTER TABLE `detalleventa`
  ADD CONSTRAINT `fk_detalleventa_producto` FOREIGN KEY (`producto_id`) REFERENCES `producto` (`producto_id`),
  ADD CONSTRAINT `fk_detalleventa_venta` FOREIGN KEY (`venta_id`) REFERENCES `venta` (`venta_id`);

--
-- Filtros para la tabla `ingreso`
--
ALTER TABLE `ingreso`
  ADD CONSTRAINT `fk_ingreso_proveedor` FOREIGN KEY (`proveedor_id`) REFERENCES `proveedor` (`proveedor_id`),
  ADD CONSTRAINT `fk_ingreso_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuario` (`usuario_id`);

--
-- Filtros para la tabla `producto`
--
ALTER TABLE `producto`
  ADD CONSTRAINT `fk_producto_categoria` FOREIGN KEY (`categoria_id`) REFERENCES `categoria` (`categoria_id`),
  ADD CONSTRAINT `fk_producto_unidadmedida` FOREIGN KEY (`unidad_id`) REFERENCES `unidadmedida` (`unidad_id`);

--
-- Filtros para la tabla `proveedor`
--
ALTER TABLE `proveedor`
  ADD CONSTRAINT `fk_proveedor_persona` FOREIGN KEY (`persona_id`) REFERENCES `persona` (`persona_id`);

--
-- Filtros para la tabla `usuario`
--
ALTER TABLE `usuario`
  ADD CONSTRAINT `fk_usuario_persona` FOREIGN KEY (`persona_id`) REFERENCES `persona` (`persona_id`),
  ADD CONSTRAINT `fk_usuario_rol` FOREIGN KEY (`rol_id`) REFERENCES `rol` (`rol_id`);

--
-- Filtros para la tabla `venta`
--
ALTER TABLE `venta`
  ADD CONSTRAINT `fk_venta_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `cliente` (`cliente_id`),
  ADD CONSTRAINT `fk_venta_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuario` (`usuario_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
-- --------------------------------------------------------
