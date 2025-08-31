<?php
class Modelo_Producto
{
    private $conexion;

    function __construct()
    {
        require_once 'modelo_conexion.php';
        $this->conexion = new conexion();
        $this->conexion->conectar();
    }

    function Listar_Producto()
    {
        $sql = "call SP_LISTAR_PRODUCTO()";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_assoc($consulta)) {
                $arreglo["data"][] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Listar_Combo_Categoria()
    {
        $sql = "call SP_LISTAR_COMBO_CATEGORIA()";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_array($consulta)) {
                $arreglo[] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Listar_Combo_UnidadMedida()
    {
        $sql = "call SP_LISTAR_COMBO_UNIDADMEDIDA()";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_array($consulta)) {
                $arreglo[] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Registrar_Producto($producto, $presentacion, $idcategoria, $idunidadmedida, $precioventa, $descripcion, $ruta)
    {
        $sql = "call SP_REGISTRAR_PRODUCTO('$producto','$presentacion','$idcategoria','$idunidadmedida','$precioventa','$descripcion','$ruta')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_array($consulta)) {
                return $respuesta = trim($row[0]);
            }
            $this->conexion->cerrar();
        }
    }

    function Editar_Producto($id, $producto, $presentacion, $precioventa, $descripcion, $estatus, $idcategoria, $idunidadmedida)
    {
        $sql = "call SP_EDITAR_PRODUCTO('$id','$producto','$presentacion','$precioventa','$descripcion','$estatus','$idcategoria','$idunidadmedida')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_array($consulta)) {
                return $respuesta = trim($row[0]);
            }
            $this->conexion->cerrar();
        }
    }

    function Editar_Foto($id, $ruta)
    {
        $sql = "call SP_EDITAR_PRODUCTO_FOTO('$id','$ruta')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_array($consulta)) {
                return $respuesta = trim($row[0]);
            }
            $this->conexion->cerrar();
        }
    }

    function Obtener_Nombre_Imagen($id)
    {
        $sql = "SELECT producto_foto FROM producto WHERE producto_id = '$id'";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_assoc($consulta)) {
                return $row['producto_foto'];
            }
            $this->conexion->cerrar();
        }
        return null;
    }
}