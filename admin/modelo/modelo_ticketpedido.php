<?php
class Modelo_TicketPedido
{
    private $conexion;

    function __construct()
    {
        require_once 'modelo_conexion.php';
        $this->conexion = new conexion();
        $this->conexion->conectar();
    }

    function Listar_TicketPedido()
    {
        $sql = "call SP_LISTAR_TICKET_PEDIDO()";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_assoc($consulta)) {
                $arreglo["data"][] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Listar_TicketPedido_Detalles($ticket_id)
    {
        $sql = "call SP_LISTAR_TICKET_PEDIDO_DETALLES('$ticket_id')";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_assoc($consulta)) {
                $arreglo["data"][] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Anular_TicketPedido($idticket)
    {
        $sql = "call SP_ANULAR_TICKET_PEDIDO('$idticket')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            return 1;
        }else{
            return 0;
        }
        $this->conexion->cerrar();
    }
}
