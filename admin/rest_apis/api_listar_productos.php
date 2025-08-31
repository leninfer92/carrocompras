<?php
header('Content-Type: application/json');
require_once '../modelo/modelo_conexion.php';

class API_Productos
{
    private $conexion;

    function __construct()
    {
        $this->conexion = new conexion();
        $this->conexion->conectar();
        
        // Check for connection errors
        if ($this->conexion->conexion->connect_error) {
            die(json_encode([
                "status" => "error",
                "message" => "Error de conexión: " . $this->conexion->conexion->connect_error
            ]));
        }
    }

    function Listar_Productos_Nuevos()
    {
        $sql = "SELECT
            pro.producto_id,
            pro.producto_nombre,
            pro.producto_presentacion,
            pro.producto_descripcion,
            pro.categoria_id,
            cat.categoria_nombre,
            pro.unidad_id,
            unm.unidad_nombre,
            pro.producto_stock,
            pro.producto_precioventa,
            pro.producto_foto,
            pro.producto_estatus,
            pro.producto_fecha
        FROM producto pro
        JOIN categoria cat ON pro.categoria_id = cat.categoria_id
        JOIN unidadmedida unm ON pro.unidad_id = unm.unidad_id
        ORDER BY pro.producto_fecha DESC
        LIMIT 8;";
        $arreglo = array();

        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($fila = mysqli_fetch_assoc($consulta)) {
                $arreglo[] = $fila;
            }
            return json_encode(["status" => "success", "data" => $arreglo]);
        } else {
            return json_encode(["status" => "error", "message" => "Error al ejecutar la consulta: " . $this->conexion->conexion->error]);
        }
    }

    function Listar_Productos_Random()
    {
        $sql = "SELECT
            pro.producto_id,
            pro.producto_nombre,
            pro.producto_presentacion,
            pro.producto_descripcion,
            pro.categoria_id,
            cat.categoria_nombre,
            pro.unidad_id,
            unm.unidad_nombre,
            pro.producto_stock,
            pro.producto_precioventa,
            pro.producto_foto,
            pro.producto_estatus,
            pro.producto_fecha
        FROM producto pro
        JOIN categoria cat ON pro.categoria_id = cat.categoria_id
        JOIN unidadmedida unm ON pro.unidad_id = unm.unidad_id
        ORDER BY RAND()
        LIMIT 8;";
        $arreglo = array();

        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($fila = mysqli_fetch_assoc($consulta)) {
                $arreglo[] = $fila;
            }
            return json_encode(["status" => "success", "data" => $arreglo]);
        } else {
            return json_encode(["status" => "error", "message" => "Error al ejecutar la consulta: " . $this->conexion->conexion->error]);
        }
    }

    function Listar_Productos_Catalogo()
    {
        // Obtener la categoría del parámetro GET si existe
        $categoria = isset($_GET['categoria']) ? $_GET['categoria'] : '';
        
        $sql = "SELECT
            pro.producto_id,
            pro.producto_nombre,
            pro.producto_presentacion,
            pro.producto_descripcion,
            pro.categoria_id,
            cat.categoria_nombre,
            pro.unidad_id,
            unm.unidad_nombre,
            pro.producto_stock,
            pro.producto_precioventa,
            pro.producto_foto,
            pro.producto_estatus,
            pro.producto_fecha
        FROM producto pro
        JOIN categoria cat ON pro.categoria_id = cat.categoria_id
        JOIN unidadmedida unm ON pro.unidad_id = unm.unidad_id
        WHERE 1=1";
        
        // Agregar filtro de categoría si se especificó
        if (!empty($categoria)) {
            $categoria = $this->conexion->conexion->real_escape_string($categoria);
            $sql .= " AND cat.categoria_nombre = '$categoria'";
        }
        
        $sql .= " ORDER BY RAND() LIMIT 40;";
        
        $arreglo = array();

        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($fila = mysqli_fetch_assoc($consulta)) {
                $arreglo[] = $fila;
            }
            return json_encode(["status" => "success", "data" => $arreglo]);
        } else {
            return json_encode(["status" => "error", "message" => "Error al ejecutar la consulta: " . $this->conexion->conexion->error]);
        }
    }

    function Listar_Productos()
    {
        $productos_nuevos = json_decode($this->Listar_Productos_Nuevos(), true);
        $productos_random = json_decode($this->Listar_Productos_Random(), true);
        $productos_catalogo = json_decode($this->Listar_Productos_Catalogo(), true);

        // Close connection after all queries are done
        $this->conexion->cerrar();
        
        return json_encode([
            "status" => "success",
            "data" => [
                "productos_nuevos" => $productos_nuevos["data"],
                "productos_random" => $productos_random["data"],
                "productos_catalogo" => $productos_catalogo["data"]
            ]
        ]);
    }
}

$api = new API_Productos();
echo $api->Listar_Productos();
