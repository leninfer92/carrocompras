<?php
class Modelo_Usuario
{
    private $conexion;

    function __construct()
    {
        require_once 'modelo_conexion.php';
        $this->conexion = new conexion();
        $this->conexion->conectar();
    }

    function Verificar_Usuario($username, $password)
    {
        $sql = "call SP_VERIFICAR_USUARIO('$username')";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_array($consulta)) {
                if (password_verify($password, $consulta_vu['usuario_password'])) {
                    $arreglo = $consulta_vu;
                }
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Listar_Usuario()
    {
        $sql = "call SP_LISTAR_USUARIO()";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_assoc($consulta)) {
                $arreglo["data"][] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Listar_Combo_Persona()
    {
        $sql = "call SP_LISTAR_COMBO_PERSONA()";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_array($consulta)) {
                $arreglo[] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Listar_Combo_Rol()
    {
        $sql = "call SP_LISTAR_COMBO_ROL()";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_array($consulta)) {
                $arreglo[] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Registrar_Usuario($usuario, $password, $email, $idpersona, $idrol, $ruta)
    {
        $sql = "call SP_REGISTRAR_USUARIO('$usuario','$password','$email','$idpersona','$idrol','$ruta')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_array($consulta)) {
                return $respuesta = trim($row[0]);
            }
            $this->conexion->cerrar();
        }
    }

    function UsuarioExistente($usuario, $email)
    {
        $sql = "SELECT COUNT(*) FROM usuario WHERE usuario_nombre = '$usuario' OR usuario_email = '$email'";
        $consulta = $this->conexion->conexion->query($sql);

        if ($row = mysqli_fetch_array($consulta)) {
            $cantidad = $row[0];
            return $cantidad > 0;
        }
        return false;
    }

    function TraerDatosUsuario($id)
    {
        $sql = "call SP_TRAER_DATOS_USUARIO('$id')";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_vu = mysqli_fetch_array($consulta)) {
                $arreglo[] = $consulta_vu;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }

    function Editar_Usuario($id, $estatus, $email, $idpersona, $idrol)
    {
        $sql = "call SP_EDITAR_USUARIO('$id','$estatus','$email','$idpersona','$idrol')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_array($consulta)) {
                return $respuesta = trim($row[0]);
            }
            $this->conexion->cerrar();
        }
    }

    function Editar_Foto($id, $ruta)
    {
        $sql = "call SP_EDITAR_USUARIO_FOTO('$id','$ruta')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_array($consulta)) {
                return $respuesta = trim($row[0]);
            }
            $this->conexion->cerrar();
        }
    }

    function Obtener_Nombre_Imagen($id)
    {
        $sql = "SELECT usuario_imagen FROM usuario WHERE usuario_id = '$id'";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_assoc($consulta)) {
                return $row['usuario_imagen'];
            }
            $this->conexion->cerrar();
        }
        return null;
    }

    function Editar_Profile($id, $nombres, $apepat, $apemat, $tdocumento, $ndocumento, $sexo, $telefono)
    {
        $sql = "call SP_EDITAR_PROFILE('$id','$nombres','$apepat','$apemat','$tdocumento','$ndocumento','$sexo','$telefono')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_array($consulta)) {
                return $respuesta = trim($row[0]);
            }
            $this->conexion->cerrar();
        }
    }

    function Editar_Contraseña($id, $contranueva)
    {
        $sql = "call SP_EDITAR_CONTRA_PROFILE('$id', '$contranueva')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            return 1;
        } else {
            return 0;
        }
        $this->conexion->cerrar();
    }
}
