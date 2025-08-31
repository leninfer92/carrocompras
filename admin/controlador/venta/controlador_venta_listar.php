<?php
require '../../modelo/modelo_venta.php';
$MV = new Modelo_Venta();

$fechainicio = htmlspecialchars($_POST['fechainicio'], ENT_QUOTES, 'UTF-8');
$fechafin = htmlspecialchars($_POST['fechafin'], ENT_QUOTES, 'UTF-8');

$consulta = $MV->Listar_Venta($fechainicio,$fechafin);
if ($consulta) {
    echo json_encode($consulta);
} else {
    echo '{
            "sEcho": 1,
            "iTotalRecords": "0",
            "iTotalDisplayRecords": "0",
            "aaData": []
        }';
}
