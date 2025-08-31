<?php
require '../../modelo/modelo_proveedor.php';
$MP = new Modelo_Proveedor();
$error = "";
$contador = 0;
$idproveedor = htmlspecialchars(strtoupper($_POST['idproveedor']), ENT_QUOTES, 'UTF-8');
$razonsocial = htmlspecialchars(strtoupper($_POST['razonsocial']), ENT_QUOTES, 'UTF-8');
$nomcontacto = htmlspecialchars(strtoupper($_POST['nomcontacto']), ENT_QUOTES, 'UTF-8');
$numcontacto = htmlspecialchars(strtoupper($_POST['numcontacto']), ENT_QUOTES, 'UTF-8');

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $razonsocial)) {
    $contador++;
    $error .= "El campo <strong>raz&#243;n social</strong> debe contener solo letras.<br>";
}

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $nomcontacto)) {
    $contador++;
    $error .= "El campo <strong>nombre de contacto</strong> debe contener solo letras.<br>";
}

if (!preg_match("/^[[:digit:]\s]*$/", $numcontacto)) {
    $contador++;
    $error .= "El campo <strong>n° de documento</strong> debe contener solo n&#250;meros.<br>";
}

if ($contador > 0) {
    echo $error;
} else {
    $consulta = $MP->Editar_Proveedor($idproveedor, $razonsocial, $nomcontacto, $numcontacto);
    echo ($consulta);
}
