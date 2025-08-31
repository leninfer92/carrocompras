<?php
require '../../modelo/modelo_rol.php';
$MR = new Modelo_Rol();
$error = "";
$contador = 0;
$id = htmlspecialchars($_POST['id'], ENT_QUOTES, 'UTF-8');
$rolactual = htmlspecialchars(strtoupper($_POST['rolactual']), ENT_QUOTES, 'UTF-8');
$rolnuevo = htmlspecialchars(strtoupper($_POST['rolnuevo']), ENT_QUOTES, 'UTF-8');
$estatus = htmlspecialchars($_POST['estatus'], ENT_QUOTES, 'UTF-8');

if (!ctype_alpha($rolnuevo)) {
    $contador++;
    $error = "El campo <strong>rol</strong> debe contener solo letras.";
}

if (!ctype_alpha($estatus)) {
    $contador++;
    $error = "El campo <strong>estado</strong> debe contener solo letras.";
}

if ($contador > 0) {
    echo $error;
} else {
    $consulta = $MR->Editar_Rol($id, $rolactual, $rolnuevo, $estatus);
    echo ($consulta);
}
