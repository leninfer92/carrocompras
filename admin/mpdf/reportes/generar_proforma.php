<?php
require_once __DIR__ . '../../vendor/autoload.php';
require_once __DIR__ . '/../../modelo/modelo_conexion.php';

$conexion = new conexion();
$conexion->conectar();

$mpdf = new \Mpdf\Mpdf();

$productosJSON = $_GET['productos'];
$productosData = json_decode(urldecode($productosJSON), true);

$subTotal = $_GET['subtotal'];
$impuestoTotal = $_GET['impuestototal'];
$totalGeneral = $_GET['totalGeneral'];
$clienteId = $_GET['clienteId'];

$consultaCliente = "SELECT 
    CONCAT_WS(' ', persona_nombre, persona_apepat, persona_apemat) AS persona,
    persona_nrodocumento AS nrodocumento
FROM cliente
INNER JOIN persona ON cliente.persona_id = persona.persona_id
WHERE cliente.cliente_id = $clienteId";

$resultado = $conexion->conexion->query($consultaCliente);
if ($row1 = $resultado->fetch_assoc()) {
    $clienteInfo = $row1;
} else {
    die("Error al obtener los datos del cliente: " . $conexion->conexion->error);
}
$numeroSerie = 'PRO-' . date('Ymd') . '-' . date('s') . '-' . date('v');
$html = '<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Reporte de Proforma</title>
    <link rel="icon" type="image/x-icon" href="../../vista/plantilla/assets/img/icons/logos/icono_94px.png" />
    <link rel="stylesheet" href="css/style.css" media="all" />
</head>
<body>
    <header>
    <div id="cabecera">
    <table id="cabecera-table">
        <tr>
        <td id="logo">
            <img style="width: 100px;" src="img/logo.png">
        </td>
        <td id="tcomprobante">
        <p style="color: #4f536b;">Ruc: 1309849382</p>
        <h2 style="font-size: 30px; color: #4f536b;">PROFORMA</h2>
        <p style="color: #4f536b;">Número de serie: ' . $numeroSerie . '</p>
        </td>
        </tr>
    </table>
    </div>
    <h1 style="font-weight: bold;">FABRICA DE PILOTOS</h1>
    <div class="info">
    <table id="info-table">
        <tr>
        <td id="project">
            <div><span>C&#201;DULA:</span> ' . $clienteInfo['nrodocumento'] . '</div>
            <div><span>CLIENTE:</span> ' . $clienteInfo['persona'] . '</div>
            <div><span>FECHA:</span> ' . date('Y-m-d') . '</div>
        </td>
        <td id="company">
            <div>Fabrica de Pilotos</div>
            <div>Ecuador, Santo Domingo de los Ts&#225;chilas</div>
            <div>(+593) 98 869 9655</div>
            <div><a href="tatianita92@hotmail.es">tatianita92@hotmail.es</a></div>
        </td>
        </tr>
    </table>
    </div>
    </header>
    <main>
        <table>
            <thead>
                <tr>
                    <th class="service">ITEM</th>
                    <th class="desc">DESCRIPCI&#211;N</th>
                    <th>CANTIDAD</th>
                    <th>PRECIO</th>
                    <th>SUBTOTAL</th>
                </tr>
            </thead>
            <tbody>';
foreach ($productosData as $producto) {
    $html .= '<tr>
                    <td class="service">' . $producto['item'] . '</td>
                    <td class="desc">' . $producto['descripcion'] . '</td>
                    <td class="qty">' . $producto['cantidad'] . '</td>
                    <td class="unit">' . $producto['precio'] . '</td>
                    <td class="total">' . $producto['subtotal'] . '</td>
                </tr>';
}
$html .= '
                <tr>
                    <td colspan="4">SUBTOTAL</td>
                    <td class="total">$' . number_format($subTotal, 2) . '</td>
                </tr>
                <tr>
                    <td colspan="4">IMPUESTO / IVA 15%</td>
                    <td class="total">$' . number_format($impuestoTotal, 2) . '</td>
                </tr>
                <tr>
                    <td colspan="4" class="grand total">TOTAL</td>
                    <td class="grand total">$' . number_format($totalGeneral, 2) . '</td>
                </tr>
            </tbody>
        </table>
    </main>
    <footer>
        La proforma se cre&#243; en una computadora y es v&#225;lida sin firma ni sello.
    </footer>
</body>
</html>';

$css = file_get_contents('css/style.css');
$mpdf->WriteHTML($css, 1);
$mpdf->WriteHTML($html);
$conexion->cerrar();
$mpdf->Output();
