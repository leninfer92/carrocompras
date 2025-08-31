<?php
require '../../modelo/modelo_ticketpedido.php';
$MT = new Modelo_TicketPedido();
$consulta = $MT->Listar_TicketPedido();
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
