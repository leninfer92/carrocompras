<?php
require '../../modelo/modelo_ticketpedido.php';
$MT = new Modelo_TicketPedido();
$ticket_id = isset($_POST['ticket_id']) ? $_POST['ticket_id'] : '';
$consulta = $MT->Listar_TicketPedido_Detalles($ticket_id);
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
