<?php
require '../../modelo/modelo_ticketpedido.php';
$MT = new Modelo_TicketPedido();
$idticket = htmlspecialchars(strtoupper($_POST['idticket']), ENT_QUOTES, 'UTF-8');
$consulta = $MT->Anular_TicketPedido($idticket);
echo ($consulta);