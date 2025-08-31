<?php
require '../../modelo/modelo_producto.php';
$MP = new Modelo_Producto();
$error = "";
$contador = 0;
$id = htmlspecialchars($_POST['id'], ENT_QUOTES, 'UTF-8');
$producto = htmlspecialchars(strtoupper($_POST['producto']), ENT_QUOTES, 'UTF-8');
$presentacion = htmlspecialchars(strtoupper($_POST['presentacion']), ENT_QUOTES, 'UTF-8');
$precioventa = htmlspecialchars($_POST['precioventa'], ENT_QUOTES, 'UTF-8');
$descripcion = htmlspecialchars($_POST['descripcion'], ENT_QUOTES, 'UTF-8');
$estatus = htmlspecialchars($_POST['estatus'], ENT_QUOTES, 'UTF-8');
$idcategoria = htmlspecialchars($_POST['idcategoria'], ENT_QUOTES, 'UTF-8');
$idunidadmedida = htmlspecialchars($_POST['idunidadmedida'], ENT_QUOTES, 'UTF-8');

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $presentacion)) {
    $contador++;
    $error .= "El campo <strong>presentaci&#243;n</strong> debe contener solo letras.<br>";
}

if (!preg_match("/^[0-9]+(?:\.[0-9]+)?$/", $precioventa)) {
    $contador++;
    $error .= "El campo <strong>precio de venta</strong> debe contener solo números o números decimales con punto.<br>";
}

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $estatus)) {
    $contador++;
    $error .= "El campo <strong>estado</strong> debe contener solo letras.<br>";
}

if (!preg_match("/^[[:digit:]\s]*$/", $idcategoria)) {
    $contador++;
    $error .= "El campo <strong>categor&#237;a</strong> debe contener solo n&#250;meros.<br>";
}

if (!preg_match("/^[[:digit:]\s]*$/", $idunidadmedida)) {
    $contador++;
    $error .= "El campo <strong>unidad de medida</strong> debe contener solo n&#250;meros.<br>";
}

if ($contador > 0) {
    echo $error;
} else {
    $consulta = $MP->Editar_Producto($id, $producto, $presentacion, $precioventa, $descripcion, $estatus, $idcategoria, $idunidadmedida);
    echo $consulta;
}