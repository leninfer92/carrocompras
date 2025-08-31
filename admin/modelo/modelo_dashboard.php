<?php
class Modelo_Dashboard
{
    private $conexion;

    function __construct()
    {
        require_once 'modelo_conexion.php';
        $this->conexion = new conexion();
        $this->conexion->conectar();
    }

    function TraerDatosWidgets($fechainicio,$fechafin)
    {
        $sql = "call SP_TRAER_DATOS_WIDGETS('$fechainicio','$fechafin')";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_assoc($consulta)) {
                $arreglo["data"][] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function TraerDatosVentasGrafico($fechainicio,$fechafin)
    {
        $sql = "call SP_TRAER_DATOS_VENTAS_GRAFICO('$fechainicio','$fechafin')";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_assoc($consulta)) {
                $arreglo["data"][] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function TraerDatosIngresosGrafico($fechainicio,$fechafin)
    {
        $sql = "call SP_TRAER_DATOS_INGRESOS_GRAFICO('$fechainicio','$fechafin')";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_assoc($consulta)) {
                $arreglo["data"][] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }
}
