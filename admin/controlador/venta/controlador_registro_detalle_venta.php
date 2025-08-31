<?php
require '../../modelo/modelo_venta.php';
$MV = new Modelo_Venta();

$id       = htmlspecialchars(strtoupper($_POST['id']), ENT_QUOTES, 'UTF-8');
$producto = htmlspecialchars(strtoupper($_POST['producto']), ENT_QUOTES, 'UTF-8');
$cantidad = htmlspecialchars(strtoupper($_POST['cantidad']), ENT_QUOTES, 'UTF-8');
$precio   = htmlspecialchars(strtoupper($_POST['precio']), ENT_QUOTES, 'UTF-8');

$array_producto = explode(",", $producto);
$array_cantidad = explode(",", $cantidad);
$array_precio   = explode(",", $precio);

for ($i = 0; $i < count($array_producto); $i++) {
    $resp = $MV->Registrar_Detalle_Venta($id, $array_producto[$i], $array_cantidad[$i], $array_precio[$i]);

    if ($resp !== 1 && $resp !== "1") {
        // Si MySQL lanzó SIGNAL, aquí tendrás "ERROR_DB: ... STOCK_INSUFICIENTE ..."
        echo $resp;
        exit;
    }
}

echo 1;
