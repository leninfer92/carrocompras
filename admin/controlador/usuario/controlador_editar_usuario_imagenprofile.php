<?php
require '../../modelo/modelo_usuario.php';
$MU = new Modelo_Usuario();

$id = htmlspecialchars($_POST['id'], ENT_QUOTES, 'UTF-8');
$nombrearchivo = htmlspecialchars($_POST['nombrearchivo'], ENT_QUOTES, 'UTF-8');

$ruta = '../../vista/plantilla/assets/img/avatars/';

$imagenAnterior = $MU->Obtener_Nombre_Imagen($id);

if (!empty($imagenAnterior)) {
    // Construimos la ruta completa usando el nombre de la imagen anterior
    $rutaImagenAnterior = $ruta . $imagenAnterior;
    if ($imagenAnterior != 'avatar.png') {
        if (file_exists($rutaImagenAnterior)) {
            unlink($rutaImagenAnterior);
        }
    }
}

if (is_array($_FILES) && count($_FILES) > 0) {
    if (move_uploaded_file($_FILES['foto']['tmp_name'], $ruta . $nombrearchivo)) {
        // Solo guardamos el nombre del archivo en lugar de la ruta completa
        $consulta = $MU->Editar_Foto($id, $nombrearchivo);
        echo $consulta;
    } else {
        echo 0;
    }
} else {
    echo 0;
}
