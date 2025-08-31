<?php
class Modelo_Ingreso
{
    private $conexion;

    function __construct()
    {
        require_once 'modelo_conexion.php';
        $this->conexion = new conexion();
        $this->conexion->conectar();
    }

    function Listar_Ingreso($fechainicio,$fechafin)
    {
        $sql = "call SP_LISTAR_INGRESO('$fechainicio','$fechafin')";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_assoc($consulta)) {
                $arreglo["data"][] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Listar_Combo_Producto()
    {
        $sql = "call SP_LISTAR_COMBO_PRODUCTO()";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_array($consulta)) {
                $arreglo[] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Listar_Combo_Proveedor()
    {
        $sql = "call SP_LISTAR_COMBO_PROVEEDOR()";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_array($consulta)) {
                $arreglo[] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Registrar_Ingreso($tcomprobante, $scomprobante, $ncomprobante, $porcentaje, $subtotal,$impuesto, $total, $idproveedor, $idusuario)
    {
        $sql = "call SP_REGISTRAR_INGRESO('$tcomprobante','$scomprobante','$ncomprobante','$porcentaje','$subtotal','$impuesto','$total','$idproveedor','$idusuario')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_array($consulta)) {
                return $respuesta = trim($row[0]);
            }
            $this->conexion->cerrar();
        }
    }

    function Registrar_Detalle_Ingreso($id, $array_producto, $array_cantidad, $array_precio)
    {
        $sql = "call SP_REGISTRAR_DETALLE_INGRESO('$id','$array_producto','$array_cantidad','$array_precio')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            return 1;
        }else{
            return 0;
        }
        $this->conexion->cerrar();
    }

    function Anular_Ingreso($idingreso)
    {
        $sql = "call SP_ANULAR_INGRESO('$idingreso')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            return 1;
        }else{
            return 0;
        }
        $this->conexion->cerrar();
    }
}
