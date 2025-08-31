<?php
require '../../modelo/modelo_usuario.php';
$MU = new Modelo_Usuario();

$id = htmlspecialchars($_POST['id'], ENT_QUOTES, 'UTF-8');
$contraactual = htmlspecialchars($_POST['contraactual'], ENT_QUOTES, 'UTF-8');
$contraactualescrita = htmlspecialchars($_POST['contraactualescrita'], ENT_QUOTES, 'UTF-8');
$contranueva = htmlspecialchars($_POST['contranueva'], ENT_QUOTES, 'UTF-8');
//$contranueva = password_hash($_POST['contranueva'], PASSWORD_DEFAULT, ['cost' => 10]);

if (password_verify($contraactualescrita, $contraactual)) {
    if ($contranueva == $contraactualescrita) {
        echo "La <strong>nueva contrase&#241;a</strong> no debe ser igual a la actual.";
    } else {
        $contranueva = password_hash($contranueva, PASSWORD_DEFAULT, ['cost' => 10]);
        $consulta = $MU->Editar_Contraseña($id, $contranueva);
        echo $consulta;
    }
} else {
    echo "La <strong>contrase&#241;a actual</strong> no es la correcta.";
}
