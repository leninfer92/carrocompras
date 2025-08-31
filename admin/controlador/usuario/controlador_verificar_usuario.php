<?php
require '../../modelo/modelo_usuario.php';
$MU = new Modelo_Usuario();

$username = htmlspecialchars($_POST['username'], ENT_QUOTES, 'UTF-8');
$password = htmlspecialchars($_POST['password'], ENT_QUOTES, 'UTF-8');
$consulta = $MU->Verificar_Usuario($username, $password);
$data = json_encode($consulta);
if (count($consulta) > 0) {
    echo $data;
} else {
    echo 0;
}
