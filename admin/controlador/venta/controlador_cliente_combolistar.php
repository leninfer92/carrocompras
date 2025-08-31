<?php
require '../../modelo/modelo_venta.php';
$MV = new Modelo_Venta();
$consulta = $MV->Listar_Combo_Cliente();
echo json_encode($consulta);
