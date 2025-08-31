<?php
require '../../modelo/modelo_venta.php';
$MV = new Modelo_Venta();

$tcomprobante = htmlspecialchars(strtoupper($_POST['tcomprobante']), ENT_QUOTES, 'UTF-8');
$scomprobante = htmlspecialchars(strtoupper($_POST['scomprobante']), ENT_QUOTES, 'UTF-8');
$ncomprobante = htmlspecialchars(strtoupper($_POST['ncomprobante']), ENT_QUOTES, 'UTF-8');
$porcentaje = htmlspecialchars(strtoupper($_POST['porcentaje']), ENT_QUOTES, 'UTF-8');
$subtotal = htmlspecialchars(strtoupper($_POST['subtotal']), ENT_QUOTES, 'UTF-8');
$impuesto = htmlspecialchars(strtoupper($_POST['impuesto']), ENT_QUOTES, 'UTF-8');
$total = htmlspecialchars(strtoupper($_POST['total']), ENT_QUOTES, 'UTF-8');
$idcliente = htmlspecialchars(strtoupper($_POST['idcliente']), ENT_QUOTES, 'UTF-8');
$idusuario = htmlspecialchars(strtoupper($_POST['idusuario']), ENT_QUOTES, 'UTF-8');

$consulta = $MV->Registrar_Venta($tcomprobante, $scomprobante, $ncomprobante, $porcentaje, $subtotal, $impuesto, $total, $idcliente, $idusuario);
echo ($consulta);
