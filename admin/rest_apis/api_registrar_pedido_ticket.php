<?php
header('Content-Type: application/json');

require_once '../modelo/modelo_conexion.php';
require_once 'clases/cErrorMessages.php';

class API_Ticket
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

    function Registrar_Pedido_Ticket()
    {
        // Obtener el JSON enviado
        $jsonData = json_decode(file_get_contents('php://input'), true);
        
        if (!$jsonData) {
            return json_encode([
                'status' => 'error',
                'message' => 'Datos JSON inválidos'
            ]);
        }

        // Iniciar transacción
        $this->conexion->conexion->begin_transaction();

        try {
            // Insertar cabecera del pedido
            $sql_cabecera = "INSERT INTO ticket (
                nombres_cliente, 
                apellidos_cliente, 
                cedula_cliente, 
                telefono_cliente, 
                metodo_envio, 
                forma_pago, 
                nro_ticket,
                fecha_registro,
                total_pedido,
                estado
            ) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?)";

            $total_pedido = 0;
            foreach ($jsonData['detalles'] as $detalle) {
                $total_pedido += $detalle['subtotal'];
            }

            $estado = "ACTIVO";
            $stmt_cabecera = $this->conexion->conexion->prepare($sql_cabecera);
            $stmt_cabecera->bind_param(
                "sssssssds",
                $jsonData['cabecera']['cliente']['nombres'],
                $jsonData['cabecera']['cliente']['apellidos'],
                $jsonData['cabecera']['cliente']['cedula'],
                $jsonData['cabecera']['cliente']['telefono'],
                $jsonData['cabecera']['opciones_compra']['metodo_envio'],
                $jsonData['cabecera']['opciones_compra']['forma_pago'],
                $jsonData['cabecera']['opciones_compra']['nro_ticket'],
                $total_pedido,
                $estado
            );

            if (!$stmt_cabecera->execute()) {
                throw new Exception("Error al insertar la cabecera del pedido");
            }

            $ticket_id = $this->conexion->conexion->insert_id;

            // Insertar detalles del pedido
            $sql_detalle = "INSERT INTO detalleticket (
                ticket_id,
                producto_id,
                nombre_producto,
                precio,
                cantidad,
                talla,
                subtotal
            ) VALUES (?, ?, ?, ?, ?, ?, ?)";

            $stmt_detalle = $this->conexion->conexion->prepare($sql_detalle);

            foreach ($jsonData['detalles'] as $detalle) {
                $stmt_detalle->bind_param(
                    "iisdisd",
                    $ticket_id,
                    $detalle['id'],
                    $detalle['nombre'],
                    $detalle['precio'],
                    $detalle['cantidad'],
                    $detalle['talla'],
                    $detalle['subtotal']
                );

                if (!$stmt_detalle->execute()) {
                    throw new Exception("Error al insertar los detalles del pedido");
                }
            }

            // Confirmar transacción
            $this->conexion->conexion->commit();

            return json_encode([
                'status_code' => 200,
                'status' => 'success',
                'message' => 'Pedido registrado correctamente'
            ]);

        } catch (Exception $e) {
            // Revertir transacción en caso de error
            $this->conexion->conexion->rollback();

            $errorCode = $e->getCode();
            $errorMessages = ErrorMessages::getMessages();
            $errorMessage = $errorMessages[$errorCode] ?? $e->getMessage();
            
            return json_encode([
                'status_code' => $e->getCode(),
                'status' => 'error',
                'message' => $errorMessage
            ]);
        }
    }
}

$api = new API_Ticket();
echo $api->Registrar_Pedido_Ticket();
