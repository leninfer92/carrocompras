<?php
require '../../modelo/modelo_categoria.php';
$MC = new Modelo_Categoria();
$error = "";
$contador = 0;
$categoria = htmlspecialchars(strtoupper($_POST['categoria']), ENT_QUOTES, 'UTF-8');

if (!preg_match("/^(?!-+)[a-zA-Z-ñáéíóú\s]*$/", $categoria)) {
    $contador++;
    $error = "El campo <strong>categor&#237;a</strong> debe contener solo letras.";
}

if ($contador > 0) {
    echo $error;
} else {
    $consulta = $MC->Registrar_Categoria($categoria);
    echo ($consulta);
}
