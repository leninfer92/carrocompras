<?php
require '../../modelo/modelo_categoria.php';
$MC = new Modelo_Categoria();
$error = "";
$contador = 0;
$id = htmlspecialchars($_POST['id'], ENT_QUOTES, 'UTF-8');
$categoria = htmlspecialchars(strtoupper($_POST['categoria']), ENT_QUOTES, 'UTF-8');
$estatus = htmlspecialchars($_POST['estatus'], ENT_QUOTES, 'UTF-8');

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $categoria)) {
    $contador++;
    $error = "El campo <strong>categor&#237;a</strong> debe contener solo letras.";
}

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $estatus)) {
    $contador++;
    $error = "El campo <strong>estado</strong> debe contener solo letras.";
}

if ($contador > 0) {
    echo $error;
} else {
    $consulta = $MC->Editar_Categoria($id, $categoria, $estatus);
    echo ($consulta);
}
