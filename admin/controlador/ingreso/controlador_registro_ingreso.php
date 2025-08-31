<?php
require '../../modelo/modelo_ingreso.php';
$MI = new Modelo_Ingreso();

$tcomprobante = htmlspecialchars(strtoupper($_POST['tcomprobante']), ENT_QUOTES, 'UTF-8');
$scomprobante = htmlspecialchars(strtoupper($_POST['scomprobante']), ENT_QUOTES, 'UTF-8');
$ncomprobante = htmlspecialchars(strtoupper($_POST['ncomprobante']), ENT_QUOTES, 'UTF-8');
$porcentaje = htmlspecialchars(strtoupper($_POST['porcentaje']), ENT_QUOTES, 'UTF-8');
$subtotal = htmlspecialchars(strtoupper($_POST['subtotal']), ENT_QUOTES, 'UTF-8');
$impuesto = htmlspecialchars(strtoupper($_POST['impuesto']), ENT_QUOTES, 'UTF-8');
$total = htmlspecialchars(strtoupper($_POST['total']), ENT_QUOTES, 'UTF-8');
$idproveedor = htmlspecialchars(strtoupper($_POST['idproveedor']), ENT_QUOTES, 'UTF-8');
$idusuario = htmlspecialchars(strtoupper($_POST['idusuario']), ENT_QUOTES, 'UTF-8');

$consulta = $MI->Registrar_Ingreso($tcomprobante, $scomprobante, $ncomprobante, $porcentaje, $subtotal, $impuesto, $total, $idproveedor, $idusuario);
echo ($consulta);
