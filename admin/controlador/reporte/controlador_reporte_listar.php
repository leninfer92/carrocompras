<?php
require '../../modelo/modelo_reporte.php';
$MR = new Modelo_Reporte();
$consulta = $MR->Listar_Reporte();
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
