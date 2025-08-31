<?php
require '../../modelo/modelo_producto.php';
$MP = new Modelo_Producto();
$error = "";
$contador = 0;
$producto = htmlspecialchars(strtoupper($_POST['producto']), ENT_QUOTES, 'UTF-8');
$presentacion = htmlspecialchars(strtoupper($_POST['presentacion']), ENT_QUOTES, 'UTF-8');
$idcategoria = htmlspecialchars($_POST['idcategoria'], ENT_QUOTES, 'UTF-8');
$idunidadmedida = htmlspecialchars($_POST['idunidadmedida'], ENT_QUOTES, 'UTF-8');
$precioventa = htmlspecialchars($_POST['precioventa'], ENT_QUOTES, 'UTF-8');
$descripcion = htmlspecialchars($_POST['descripcion'], ENT_QUOTES, 'UTF-8');
$nombrearchivo = htmlspecialchars($_POST['nombrearchivo'], ENT_QUOTES, 'UTF-8');

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $presentacion)) {
    $contador++;
    $error .= "El campo <strong>presentaci&#243;n</strong> debe contener solo letras.<br>";
}

if (!preg_match("/^[[:digit:]\s]*$/", $idcategoria)) {
    $contador++;
    $error .= "El campo <strong>categor&#237;a</strong> debe contener solo n&#250;meros.<br>";
}

if (!preg_match("/^[[:digit:]\s]*$/", $idunidadmedida)) {
    $contador++;
    $error .= "El campo <strong>unidad de medida</strong> debe contener solo n&#250;meros.<br>";
}

if (!preg_match("/^[0-9]+(?:\.[0-9]+)?$/", $precioventa)) {
    $contador++;
    $error .= "El campo <strong>precio de venta</strong> debe contener solo números o números decimales con punto.<br>";
}

if ($contador > 0) {
    echo $error;
} else {
    if (is_array($_FILES) && count($_FILES) > 0) {
        if (move_uploaded_file($_FILES['foto']['tmp_name'], "../../vista/plantilla/assets/img/productos/" . $nombrearchivo)) {
            $consulta = $MP->Registrar_Producto($producto, $presentacion, $idcategoria, $idunidadmedida, $precioventa, $descripcion, $nombrearchivo);
            echo $consulta;
        } else {
            echo 0;
        }
    } else {
        $nombrearchivo = "";
        $consulta = $MP->Registrar_Producto($producto, $presentacion, $idcategoria, $idunidadmedida, $precioventa, $descripcion, $nombrearchivo);
        echo $consulta;
    }
}