<?php

class ErrorMessages
{
    public static function getMessages()
    {
        return [
            1146 => "LA TABLA NO EXISTE.",
            1054 => "COLUMNA DESCONOCIDA.",
            1064 => "ERROR DE SINTAXIS EN LA CONSULTA.",
            1062 => "ENTRADA DUPLICADA.",
            1452 => "NO SE PUEDE AGREGAR O ACTUALIZAR UNA FILA: LA FILA DE CLAVE FORÁNEA NO SE ENCUENTRA.",
            1364 => "CAMPO NO PUEDE SER NULO.",
            1406 => "EL VALOR PARA EL CAMPO ES DEMASIADO LARGO.",
            1265 => "VALOR DE COLUMNA FUERA DE RANGO.",
            2006 => "EL SERVIDOR MYSQL HA CAÍDO.",
            2013 => "EL SERVIDOR MYSQL HA PERDIDO LA CONEXIÓN."
        ];
    }
}
