<?php

require_once __DIR__ . '../../vendor/autoload.php';
require_once __DIR__ . '/../../modelo/modelo_conexion.php';

$conexion = new conexion();
$conexion->conectar();

$mpdf = new \Mpdf\Mpdf();

$query = "SELECT
venta.venta_id,
venta.cliente_id,
CONCAT_WS(' ',persona.persona_nombre,persona.persona_apepat,persona.persona_apemat) AS cliente,
persona.persona_nrodocumento,
persona.persona_telefono,
venta.venta_tipocomprobante,
venta.venta_seriecomprobante,
venta.venta_numcomprobante,
venta.venta_fecha,
venta.venta_subtotal,
venta.venta_impuesto,
venta.venta_total,
venta.venta_porcentaje
FROM
venta
INNER JOIN
cliente
ON
venta.cliente_id = cliente.cliente_id
INNER JOIN
persona
ON
cliente.persona_id = persona.persona_id
WHERE venta.venta_id = '".$_GET['codigo']."'";
$resultado = $conexion->conexion->query($query);
while($row1 = $resultado->fetch_assoc()){
  $html = '<!DOCTYPE html>
  <html lang="en">

  <head>
    <meta charset="utf-8">
    <title>Reporte de venta</title>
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
            <td id="tcomprobante">';
            if($row1['venta_tipocomprobante'] == 'FACTURA'){
              $html.='
              <p style="color: #4f536b;">Ruc: 1309849382</p><h2 style="font-size: 28px; color: #4f536b;">'.$row1['venta_tipocomprobante'].' DE VENTA</h2>
              <p style="color: #4f536b;">Número de serie: '.$row1['venta_seriecomprobante'].'-'.$row1['venta_numcomprobante'].'</p>
              ';
            }else{
              $html.='
              <p style="color: #4f536b;">Ruc: 1309849382</p><h2 style="font-size: 28px; color: #4f536b;">'.$row1['venta_tipocomprobante'].'</h2>
              <p style="color: #4f536b;">Número de serie: '.$row1['venta_seriecomprobante'].'-'.$row1['venta_numcomprobante'].'</p>
              ';
            }
            $html.='
            </td>
          </tr>
        </table>
      </div>
      <h1 style="font-weight: bold;">FABRICA DE PILOTOS</h1>
      <div class="info">
        <table id="info-table">
          <tr>
            <td id="project">
              <div><span>C&#201;DULA:</span> '.$row1['persona_nrodocumento'].'</div>
              <div><span>CLIENTE:</span> '.$row1['cliente'].'</div>
              <div><span>N&#218;MERO DE CONTACTO:</span> '.$row1['persona_telefono'].'</div>
              <div><span>FECHA:</span> '.$row1['venta_fecha'].'</div>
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
          $query2 = "SELECT
              producto.producto_nombre,
              detalleventa.detalleventa_cantidad,
              detalleventa.detalleventa_precio,
              detalleventa.detalleventa_cantidad * detalleventa.detalleventa_precio AS subtotal
            FROM
              detalleventa
            INNER JOIN
              producto
            ON
              detalleventa.producto_id = producto.producto_id
            WHERE
              detalleventa.venta_id = '".$row1['venta_id']."'";
          $contador = 0;
          $resultado2 = $conexion->conexion->query($query2);
          while($row2 = $resultado2->fetch_assoc()){
            $contador ++;
            $html.='<tr>
              <td class="service">'.$contador.'</td>
              <td class="desc">'.$row2['producto_nombre'].'</td>
              <td class="qty">'.$row2['detalleventa_cantidad'].'</td>
              <td class="unit">$'.$row2['detalleventa_precio'].'</td>
              <td class="total">$'.$row2['subtotal'].'</td>
            </tr>';
          }
          if($row1['venta_tipocomprobante'] == 'FACTURA'){
            $html.='
            <tr>
              <td style="text-align: center;" colspan="2" rowspan="4"><barcode code="54321068" type="qr" size="1.2" /></td>
            </tr>
            <tr>
              <td colspan="2">SUBTOTAL</td>
              <td class="total">$'.$row1['venta_subtotal'].'</td>
            </tr>
            <tr>
              <td colspan="2">IMPUESTO / IVA 12%</td>
              <td class="total">$'.$row1['venta_impuesto'].'</td>
            </tr>
            <tr>
              <td colspan="2" class="grand total">TOTAL</td>
              <td class="grand total">$'.$row1['venta_total'].'</td>
            </tr>';
          }else{
            $html.='
            <tr>
              <td colspan="4">SUBTOTAL</td>
              <td class="total">$'.$row1['venta_total'].'</td>
            </tr>
            <tr>
              <td colspan="4">IMPUESTO / IVA 15%</td>
              <td class="total">$0.00</td>
            </tr>
            <tr>
              <td colspan="4" class="grand total">TOTAL</td>
              <td class="grand total">$'.$row1['venta_total'].'</td>
            </tr>';
          }
          $html.='
        </tbody>
      </table>
    </main>
    <footer>
      La '.strtolower($row1['venta_tipocomprobante']).' se cre&#243; en una computadora y es v&#225;lida sin firma ni sello.
    </footer>
  </body>

  </html>';
}
$css = file_get_contents('css/style.css');
$mpdf->WriteHTML($css,1);
$mpdf->WriteHTML($html);
$conexion->cerrar();
$mpdf->Output();