<?php
require '../../modelo/modelo_unidadmedida.php';
$MU = new Modelo_UnidadMedida();
$error = "";
$contador = 0;
$unidadmedida = htmlspecialchars(strtoupper($_POST['unidadmedida']), ENT_QUOTES, 'UTF-8');
$unidadmedidaabreviatura = htmlspecialchars(strtoupper($_POST['unidadmedidaabreviatura']), ENT_QUOTES, 'UTF-8');

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $unidadmedida)) {
    $contador++;
    $error = "El campo <strong>unidad de medida</strong> debe contener solo letras.";
}

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $unidadmedidaabreviatura)) {
    $contador++;
    $error = "El campo <strong>abreviatura</strong> debe contener solo letras.";
}

if ($contador > 0) {
    echo $error;
} else {
    $consulta = $MU->Registrar_UnidadMedida($unidadmedida,$unidadmedidaabreviatura);
    echo ($consulta);
}
