<?php
require '../../modelo/modelo_usuario.php';
$MU = new Modelo_Usuario();
$error = "";
$contador = 0;
$id = htmlspecialchars($_POST['id'], ENT_QUOTES, 'UTF-8');
$estatus = htmlspecialchars($_POST['estatus'], ENT_QUOTES, 'UTF-8');
$email = htmlspecialchars($_POST['email'], ENT_QUOTES, 'UTF-8');
$idpersona = htmlspecialchars($_POST['idpersona'], ENT_QUOTES, 'UTF-8');
$idrol = htmlspecialchars($_POST['idrol'], ENT_QUOTES, 'UTF-8');

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $estatus)) {
    $contador++;
    $error .= "El campo <strong>estado</strong> debe contener solo letras.<br>";
}

if (!preg_match("/^[[:digit:]\s]*$/", $idpersona)) {
    $contador++;
    $error .= "El campo <strong>persona</strong> debe contener solo n&#250;meros.<br>";
}

if (!preg_match("/^[[:digit:]\s]*$/", $idrol)) {
    $contador++;
    $error .= "El campo <strong>rol</strong> debe contener solo n&#250;meros.<br>";
}

if ($contador > 0) {
    echo $error;
} else {
    $consulta = $MU->Editar_Usuario($id, $estatus, $email, $idpersona, $idrol);
    echo $consulta;
}
