<?php
class Modelo_Venta
{
    private $conexion;

    function __construct()
    {
        require_once 'modelo_conexion.php';
        $this->conexion = new conexion();
        $this->conexion->conectar();
    }

    function Listar_Venta($fechainicio,$fechafin)
    {
        $sql = "call SP_LISTAR_VENTA('$fechainicio','$fechafin')";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_assoc($consulta)) {
                $arreglo["data"][] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Listar_Combo_Cliente()
    {
        $sql = "call SP_LISTAR_COMBO_CLIENTE()";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_array($consulta)) {
                $arreglo[] = $consulta_vu;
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

    function Registrar_Venta($tcomprobante, $scomprobante, $ncomprobante, $porcentaje, $subtotal, $impuesto, $total, $idcliente, $idusuario)
    {
        $sql = "call SP_REGISTRAR_VENTA('$tcomprobante','$scomprobante','$ncomprobante','$porcentaje','$subtotal','$impuesto','$total','$idcliente','$idusuario')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_array($consulta)) {
                return $respuesta = trim($row[0]);
            }
            $this->conexion->cerrar();
        }
    }

    function Registrar_Detalle_Venta($id, $array_producto, $array_cantidad, $array_precio)
{
    $sql = "call SP_REGISTRAR_DETALLE_VENTA('$id','$array_producto','$array_cantidad','$array_precio')";
    if ($consulta = $this->conexion->conexion->query($sql)) {
        return 1;
    } else {
        // Propaga el error de MySQL (p. ej., STOCK_INSUFICIENTE...)
        return "ERROR_DB: " . $this->conexion->conexion->error;
    }
}


    function Anular_Venta($idventa)
    {
        $sql = "call SP_ANULAR_VENTA('$idventa')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            return 1;
        }else{
            return 0;
        }
        $this->conexion->cerrar();
    }
}
