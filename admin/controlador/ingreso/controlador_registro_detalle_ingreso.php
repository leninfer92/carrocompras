<?php
require '../../modelo/modelo_ingreso.php';
$MI = new Modelo_Ingreso();

$id = htmlspecialchars(strtoupper($_POST['id']), ENT_QUOTES, 'UTF-8');
$producto = htmlspecialchars(strtoupper($_POST['producto']), ENT_QUOTES, 'UTF-8');
$cantidad = htmlspecialchars(strtoupper($_POST['cantidad']), ENT_QUOTES, 'UTF-8');
$precio = htmlspecialchars(strtoupper($_POST['precio']), ENT_QUOTES, 'UTF-8');
$array_producto = explode(",",$producto);
$array_cantidad = explode(",",$cantidad);
$array_precio = explode(",",$precio);
for ($i=0; $i < count($array_producto); $i++) { 
    $consulta = $MI->Registrar_Detalle_Ingreso($id, $array_producto[$i], $array_cantidad[$i], $array_precio[$i]);
}


echo ($consulta);
