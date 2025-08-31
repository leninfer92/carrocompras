<?php
require '../../modelo/modelo_rol.php';
$MR = new Modelo_Rol();
$error = "";
$contador = 0;
$rol = htmlspecialchars(strtoupper($_POST['rol']), ENT_QUOTES, 'UTF-8');

if (!ctype_alpha($rol)) {
    $contador++;
    $error = "El campo <strong>rol</strong> debe contener solo letras.";
}

if ($contador > 0) {
    echo $error;
} else {
    $consulta = $MR->Registrar_Rol($rol);
    echo ($consulta);
}
