<?php
require '../../modelo/modelo_ingreso.php';
$MI = new Modelo_Ingreso();
$consulta = $MI->Listar_Combo_Producto();
echo json_encode($consulta);
