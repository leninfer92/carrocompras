<?php

require_once __DIR__ . '../../vendor/autoload.php';
require_once __DIR__ . '/../../modelo/modelo_conexion.php';

$conexion = new conexion();
$conexion->conectar();

$mpdf = new \Mpdf\Mpdf();

$query = "SELECT
    pro.producto_foto,
    pro.producto_nombre,
    pro.producto_stock,
    pro.producto_precioventa,
    pro.producto_fecha
FROM producto pro
ORDER BY pro.producto_nombre ASC;";

$resultado = $conexion->conexion->query($query);

$html = '<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Reporte de Productos</title>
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
                            <h2 style="font-size: 28px; color: #4f536b;">PRODUCTOS</h2>
                            <p style="color: #4f536b;">Fecha de generación: ' . date('Y-m-d H:i:s') . '</p>
                        </td>
                    </tr>
                </table>
            </div>
            <h1 style="font-weight: bold;">FABRICA DE PILOTOS</h1>
        </header>
        
        <main>
            <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                <thead>
                    <tr style="background-color: #4f536b; color: white;">
                        <th style="padding: 8px; border: 1px solid #ddd; color: white; font-weight: bold;">N°</th>
                        <th style="padding: 8px; border: 1px solid #ddd; color: white; font-weight: bold;">Foto</th>
                        <th style="padding: 8px; border: 1px solid #ddd; text-align: left; color: white; font-weight: bold;">Nombre</th>
                        <th style="padding: 8px; border: 1px solid #ddd; color: white; font-weight: bold;">Stock</th>
                        <th style="padding: 8px; border: 1px solid #ddd; color: white; font-weight: bold;">Precio Venta</th>
                        <th style="padding: 8px; border: 1px solid #ddd; color: white; font-weight: bold;">Fecha Registro</th>
                    </tr>
                </thead>
                <tbody>';

$contador = 1;
while ($row = $resultado->fetch_assoc()) {
    $html .= '<tr>
        <td style="padding: 6px; border: 1px solid #ddd; text-align: center; font-size: 11px;">' . $contador . '</td>
        <td style="padding: 6px; border: 1px solid #ddd; text-align: center; font-size: 11px;"><img src="../../vista/plantilla/assets/img/productos/' . $row['producto_foto'] . '" style="width: 50px; height: 50px; object-fit: contain; border-radius: 15px;"></td>
        <td style="padding: 6px; border: 1px solid #ddd; text-align: center; text-align: left; font-size: 11px;">' . $row['producto_nombre'] . '</td>
        <td style="padding: 6px; border: 1px solid #ddd; text-align: center; font-size: 11px;">' . $row['producto_stock'] . '</td>
        <td style="padding: 6px; border: 1px solid #ddd; text-align: center; font-size: 11px;">' . $row['producto_precioventa'] . '</td>
        <td style="padding: 6px; border: 1px solid #ddd; text-align: center; font-size: 11px;">' . $row['producto_fecha'] . '</td>
    </tr>';
    $contador++;
}

$html .= '</tbody>
            </table>
        </main>
        
        <footer>
            <div style="text-align: center; margin-top: 20px; font-size: 12px; color: #666;">
                <p>Fabrica de Pilotos - Todos los derechos reservados</p>
                <p>Ecuador, Santo Domingo de los Tsáchilas - (+593) 98 869 9655</p>
            </div>
        </footer>
    </body>
</html>';

$css = file_get_contents('css/style.css');
$mpdf->WriteHTML($css, 1);
$mpdf->WriteHTML($html);
$conexion->cerrar();
$mpdf->Output();
