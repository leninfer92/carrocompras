<?php

require_once __DIR__ . '../../vendor/autoload.php';
require_once __DIR__ . '/../../modelo/modelo_conexion.php';

$conexion = new conexion();
$conexion->conectar();

$mpdf = new \Mpdf\Mpdf();

$query = "SELECT
    CONCAT(per.persona_apepat, ' ', per.persona_apemat, ' ', per.persona_nombre) as nombre_completo,
    per.persona_nrodocumento,
    per.persona_sexo,
    per.persona_telefono,
    per.persona_fregistro
FROM persona per
JOIN proveedor pro ON per.persona_id = pro.persona_id
ORDER BY nombre_completo ASC;";

$resultado = $conexion->conexion->query($query);

$html = '<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Reporte de Proveedores</title>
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
                            <h2 style="font-size: 28px; color: #4f536b;">PROVEEDORES</h2>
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
                        <th style="padding: 8px; border: 1px solid #ddd; text-align: left; color: white; font-weight: bold;">Nombres y Apellidos</th>
                        <th style="padding: 8px; border: 1px solid #ddd; color: white; font-weight: bold;">DNI/Cédula</th>
                        <th style="padding: 8px; border: 1px solid #ddd; color: white; font-weight: bold;">Sexo</th>
                        <th style="padding: 8px; border: 1px solid #ddd; color: white; font-weight: bold;">Teléfono</th>
                        <th style="padding: 8px; border: 1px solid #ddd; color: white; font-weight: bold;">Fecha Registro</th>
                    </tr>
                </thead>
                <tbody>';

$contador = 1;
while ($row = $resultado->fetch_assoc()) {
    $html .= '<tr>
        <td style="padding: 6px; border: 1px solid #ddd; text-align: center; font-size: 11px;">' . $contador . '</td>
        <td style="padding: 6px; border: 1px solid #ddd; text-align: left; font-size: 11px;">' . $row['nombre_completo'] . '</td>
        <td style="padding: 6px; border: 1px solid #ddd; text-align: center; font-size: 11px;">' . $row['persona_nrodocumento'] . '</td>
        <td style="padding: 6px; border: 1px solid #ddd; text-align: center; font-size: 11px;">' . $row['persona_sexo'] . '</td>
        <td style="padding: 6px; border: 1px solid #ddd; text-align: center; font-size: 11px;">' . $row['persona_telefono'] . '</td>
        <td style="padding: 6px; border: 1px solid #ddd; text-align: center; font-size: 11px;">' . $row['persona_fregistro'] . '</td>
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
