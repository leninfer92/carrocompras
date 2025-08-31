<?php
require '../../modelo/modelo_venta.php';
$MV = new Modelo_Venta();
$consulta = $MV->Listar_Combo_Producto();
echo json_encode($consulta);
