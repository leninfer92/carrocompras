var t_cliente;
function listar_cliente() {
    let rol = document.getElementById('txt_id_rol').value;
    t_cliente = $("#tabla_cliente").DataTable({
        "ordering": true,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/cliente/controlador_cliente_listar.php",
        },
        "columns": [
            { "defaultContent": "" },
            {
                "data": "persona",
                render: function (data, type, row) {
                    return '<strong>' + data + '</strong>';
                }
            },
            { "data": "persona_tipodocumento" },
            { "data": "persona_nrodocumento" },
            { "data": "persona_sexo" },
            { "data": "persona_telefono" },
            {
                "data": "cliente_estatus",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<span class="badge bg-label-primary me-1">' + data + '</span>';
                    } else {
                        return '<span class="badge bg-label-danger me-1">' + data + '</span>';
                    }
                }
            },
            {
                "data": "cliente_estatus",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<div class="dropdown"><button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown"><i class="bx bx-dots-vertical-rounded"></i></button><div class="dropdown-menu"><a class="dropdown-item-danger text-danger desactivar" href="javascript:void(0);"><i class="bx bx-x-circle me-1"></i> Desactivar cliente</a></div></div>';
                    } else {
                        return '<div class="dropdown"><button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown"><i class="bx bx-dots-vertical-rounded"></i></button><div class="dropdown-menu">' + (rol === "4" ? '' : '<a class="dropdown-item borrar" href="javascript:void(0);"><i class="bx bx-trash me-1"></i> Borrar</a>') + '<hr><a class="dropdown-item-primary text-primary activar" href="javascript:void(0);"><i class="bx bx-check-circle me-1"></i> Activar cliente</a></div></div>';
                    }
                }
            },
        ],
        "fnRowCallback": function (nRow, aData, iDisplayIndex, iDisplayIndexFull) {
            $($(nRow).find("td")[7]).css('text-align', 'left');
            $(nRow).find('[data-bs-toggle="tooltip"]').tooltip();
        },
        "language": idioma_espanol,
        select: true
    });
    t_cliente.on('draw.dt', function () {
        var PageInfo = $('#tabla_cliente').DataTable().page.info();
        t_cliente.column(0, { page: 'current' }).nodes().each(function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        });
    });
}

function AbrirModal() {
    $("#modal_registro").modal({ backdrop: 'static', keyboard: false });
    $("#modal_registro").modal('show');
    document.getElementById('div_error').style.display = "none";
    LimpiarModal();
}

function Registrar_Cliente() {
    var nombre = document.getElementById('txtnombre').value;
    var apepat = document.getElementById('txtapepat').value;
    var apemat = document.getElementById('txtapemat').value;
    var tdocumento = document.getElementById('cbm_tdocumento').value;
    var ndocumento = document.getElementById('txtnro').value;
    var sexo = document.getElementById('cbm_sexo').value;
    var telefono = document.getElementById('txttelefono').value;

    if (nombre === '' || apepat === '' || apemat === '' || tdocumento === '' || ndocumento === '' || sexo === '' || telefono === '') {
        MensajeError(nombre, apepat, apemat, tdocumento, ndocumento, sexo, telefono, 'div_error');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/cliente/controlador_registro_cliente.php',
        type: 'POST',
        data: {
            nombre: nombre,
            apepat: apepat,
            apemat: apemat,
            tdocumento: tdocumento,
            ndocumento: ndocumento,
            sexo: sexo,
            telefono: telefono,
        }
    }).done(function (resp) {
        if (isNaN(resp)) {
            document.getElementById('div_error').style.display = "block";
            document.getElementById('div_error').innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + resp;
            return swal({
                icon: 'error',
                text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
                button: 'Entendido',
            });
        } else {
            if (resp > 0) {
                document.getElementById('div_error').style.display = "none";
                document.getElementById('div_error').innerHTML = "";
                if (resp == 1) {
                    t_cliente.ajax.reload();
                    LimpiarModal();
                    $("#modal_registro").modal('hide');
                    return swal({
                        icon: 'success',
                        text: 'Éxito, no se ha detectado errores. El registro se guardo correctamente.',
                        button: 'Entendido',
                    });
                } else {
                    return swal({
                        icon: 'warning',
                        text: 'Lo sentimos, parece que se han detectado errores. El cliente ingresado ya se encuentra registrado.',
                        button: 'Entendido',
                    });
                }
            } else {
                return swal({
                    icon: 'error',
                    text: 'Lo sentimos, parece que se han detectado errores. El registro no se pudo completar.',
                    button: 'Entendido',
                });
            }
        }
    });
}

$('#tabla_cliente').on('click', '.activar', function () {
    var data = t_cliente.row($(this).parents('tr')).data();
    if (t_cliente.row(this).child.isShown()) {
        var data = t_cliente.row(this).data();
    }

    swal({
        icon: 'warning',
        text: '¿Desea activar al cliente?',
        buttons: ['Cancelar', 'Sí, actívalo']
    }).then((result) => {
        if (result) {
            Editar_Estatus_Cliente(data.cliente_id,'ACTIVO');
        }
    });
});

$('#tabla_cliente').on('click', '.desactivar', function () {
    var data = t_cliente.row($(this).parents('tr')).data();
    if (t_cliente.row(this).child.isShown()) {
        var data = t_cliente.row(this).data();
    }

    swal({
        icon: 'warning',
        text: '¿Desea desactivar al cliente?',
        buttons: ['Cancelar', 'Sí, desactívalo']
    }).then((result) => {
        if (result) {
            Editar_Estatus_Cliente(data.cliente_id,'INACTIVO');
        }
    });
});

function Editar_Estatus_Cliente(idcliente,estatus){
    $.ajax({
        url: '../controlador/cliente/controlador_editarestatus_cliente.php',
        type: 'POST',
        data: {
            idcliente: idcliente,
            estatus: estatus,
        }
    }).done(function(resp){
        if(resp > 0){
            if(estatus == "ACTIVO"){
                swal({
                    icon: 'success',
                    text: 'Éxito, no se ha detectado errores. Cliente activado.',
                    button: 'Entendido',
                });
            }else{
                swal({
                    icon: 'success',
                    text: 'Éxito, no se ha detectado errores. Cliente desactivado.',
                    button: 'Entendido',
                });
            }
            t_cliente.ajax.reload();
        }else{
            return swal({
                icon: 'error',
                text: 'Lo sentimos, parece que se han detectado errores. No se puso actualizar el dato.',
                button: 'Entendido',
            });
        }
    });
}

function MensajeError(nombre, apepat, apemat, tdocumento, ndocumento, sexo, telefono, id) {
    var cadena = "";
    if (nombre === "") {
        cadena += "El campo <strong>nombre</strong> no debe quedar vac&#237;o.<br>"
    }

    if (apepat === "") {
        cadena += "El campo <strong>apellido paterno</strong> no debe quedar vac&#237;o.<br>"
    }

    if (apemat === "") {
        cadena += "El campo <strong>apellido materno</strong> no debe quedar vac&#237;o.<br>"
    }

    if (tdocumento === "") {
        cadena += "El campo <strong>tipo de documento</strong> no debe quedar vac&#237;o.<br>"
    }

    if (ndocumento === "") {
        cadena += "El campo <strong>n° de documento</strong> no debe quedar vac&#237;o.<br>"
    }

    if (sexo === "") {
        cadena += "El campo<strong>genero</strong> no debe quedar vac&#237;o.<br>"
    }

    if (telefono === "") {
        cadena += "El campo <strong>tel&#233;fono</strong> no debe quedar vac&#237;o.<br>"
    }

    document.getElementById(id).style.display = "block";
    document.getElementById(id).innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + cadena;
}

function LimpiarModal() {
    document.getElementById('txtnombre').value = "";
    document.getElementById('txtapepat').value = "";
    document.getElementById('txtapemat').value = "";
    document.getElementById('txtnro').value = "";
    document.getElementById('txttelefono').value = "";
}