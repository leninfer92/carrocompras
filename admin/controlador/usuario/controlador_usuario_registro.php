<?php
require '../../modelo/modelo_usuario.php';
$MU = new Modelo_Usuario();
$error = "";
$contador = 0;

$usuario = htmlspecialchars($_POST['usuario'], ENT_QUOTES, 'UTF-8');
$password = password_hash($_POST['password'], PASSWORD_DEFAULT, ['cost' => 10]);
$email = htmlspecialchars($_POST['email'], ENT_QUOTES, 'UTF-8');
$idpersona = htmlspecialchars($_POST['idpersona'], ENT_QUOTES, 'UTF-8');
$idrol = htmlspecialchars($_POST['idrol'], ENT_QUOTES, 'UTF-8');
$nombrearchivo = htmlspecialchars($_POST['nombrearchivo'], ENT_QUOTES, 'UTF-8');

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
    if (is_array($_FILES) && count($_FILES) > 0) {
        if (move_uploaded_file($_FILES['foto']['tmp_name'], $nombrearchivo)) {
            $consulta = $MU->Registrar_Usuario($usuario, $password, $email, $idpersona, $idrol, $nombrearchivo);
            echo $consulta;
        } else {
            echo 0;
        }
    } else {
        $nombrearchivo = "";
        $consulta = $MU->Registrar_Usuario($usuario, $password, $email, $idpersona, $idrol, $nombrearchivo);
        echo $consulta;
    }
}
