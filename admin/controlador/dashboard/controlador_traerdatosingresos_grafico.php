<?php
require '../../modelo/modelo_dashboard.php';
$MD = new Modelo_Dashboard();
$fechainicio = htmlspecialchars($_POST['fechainicio'], ENT_QUOTES, 'UTF-8');
$fechafin = htmlspecialchars($_POST['fechafin'], ENT_QUOTES, 'UTF-8');
$consulta = $MD->TraerDatosIngresosGrafico($fechainicio,$fechafin);
echo json_encode($consulta);
