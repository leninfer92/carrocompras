<?php
require '../../modelo/modelo_proveedor.php';
$MP = new Modelo_Proveedor();
$error = "";
$contador = 0;
$nombre = htmlspecialchars(strtoupper($_POST['nombre']), ENT_QUOTES, 'UTF-8');
$apepat = htmlspecialchars(strtoupper($_POST['apepat']), ENT_QUOTES, 'UTF-8');
$apemat = htmlspecialchars(strtoupper($_POST['apemat']), ENT_QUOTES, 'UTF-8');
$razonsocial = htmlspecialchars(strtoupper($_POST['razonsocial']), ENT_QUOTES, 'UTF-8');
$nomcontacto = htmlspecialchars(strtoupper($_POST['nomcontacto']), ENT_QUOTES, 'UTF-8');
$numcontacto = htmlspecialchars(strtoupper($_POST['numcontacto']), ENT_QUOTES, 'UTF-8');
$tdocumento = htmlspecialchars(strtoupper($_POST['tdocumento']), ENT_QUOTES, 'UTF-8');
$ndocumento = htmlspecialchars(strtoupper($_POST['ndocumento']), ENT_QUOTES, 'UTF-8');
$sexo = htmlspecialchars(strtoupper($_POST['sexo']), ENT_QUOTES, 'UTF-8');
$telefono = htmlspecialchars(strtoupper($_POST['telefono']), ENT_QUOTES, 'UTF-8');

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $nombre)) {
    $contador++;
    $error .= "El campo <strong>nombre</strong> debe contener solo letras.<br>";
}

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $apepat)) {
    $contador++;
    $error .= "El campo <strong>apellido paterno</strong> debe contener solo letras.<br>";
}

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $apemat)) {
    $contador++;
    $error .= "El campo <strong>apellido materno</strong> debe contener solo letras.<br>";
}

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

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $tdocumento)) {
    $contador++;
    $error .= "El campo <strong>tipo de documento</strong> debe contener solo letras.<br>";
}

if (!preg_match("/^[[:digit:]\s]*$/", $ndocumento)) {
    $contador++;
    $error .= "El campo <strong>n° de documento</strong> debe contener solo n&#250;meros.<br>";
}

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $sexo)) {
    $contador++;
    $error .= "El campo <strong>g&#233;nero</strong> debe contener solo letras.<br>";
}

if (!preg_match("/^[[:digit:]\s]*$/", $telefono)) {
    $contador++;
    $error .= "El campo <strong>tel&#233;fono</strong> debe contener solo n&#250;meros.<br>";
}

if ($contador > 0) {
    echo $error;
} else {
    $consulta = $MP->Registrar_Proveedor($nombre, $apepat, $apemat, $razonsocial, $nomcontacto, $numcontacto, $tdocumento, $ndocumento, $sexo, $telefono);
    echo ($consulta);
}