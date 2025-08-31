<?php
header('Content-Type: application/json');
require_once '../modelo/modelo_conexion.php';

class API_Categorias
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

    function Listar_Categorias_Catalogo()
    {
        $sql = "SELECT
            cat.categoria_id,
            cat.categoria_nombre,
            cat.categoria_fregistro,
            cat.categoria_estatus
        FROM categoria cat;";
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

    function Listar_Categorias_Footer()
    {
        $sql = "SELECT
            cat.categoria_id,
            cat.categoria_nombre,
            cat.categoria_fregistro,
            cat.categoria_estatus
        FROM categoria cat
        ORDER BY RAND()
        LIMIT 4;";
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

    function Listar_Categorias()
    {
        $categorias_catalogo = json_decode($this->Listar_Categorias_Catalogo(), true);
        $categorias_footer = json_decode($this->Listar_Categorias_Footer(), true);

        // Close connection after all queries are done
        $this->conexion->cerrar();
        
        return json_encode([
            "status" => "success",
            "data" => [
                "categorias_catalogo" => $categorias_catalogo["data"],
                "categorias_footer" => $categorias_footer["data"]
            ]
        ]);
    }
}

$api = new API_Categorias();
echo $api->Listar_Categorias();
