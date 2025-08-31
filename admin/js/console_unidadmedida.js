var t_unidadmedida;
function listar_unidadmedida() {
    let rol = document.getElementById('txt_id_rol').value;
    t_unidadmedida = $("#tabla_unidadmedida").DataTable({
        "ordering": true,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/unidadmedida/controlador_unidadmedida_listar.php",
        },
        "columns": [
            { "defaultContent": "" },
            {
                "data": "unidad_nombre",
                render: function (data, type, row) {
                    return '<strong>' + data + '</strong>';
                }
            },
            { "data": "unidad_abreviatura" },
            { "data": "unidad_fregistro" },
            {
                "data": "unidad_estatus",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<span class="badge bg-label-primary me-1">' + data + '</span>';
                    } else {
                        return '<span class="badge bg-label-danger me-1">' + data + '</span>';
                    }
                }
            },
            {
                "data": "unidad_estatus",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<div class="dropdown"><button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown"><i class="bx bx-dots-vertical-rounded"></i></button><div class="dropdown-menu"><a class="dropdown-item editar" href="javascript:void(0);"><i class="bx bx-edit-alt me-1"></i> Editar</a></div></div>';
                    } else {
                        return '<div class="dropdown"><button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown"><i class="bx bx-dots-vertical-rounded"></i></button><div class="dropdown-menu"><a class="dropdown-item editar" href="javascript:void(0);"><i class="bx bx-edit-alt me-1"></i> Editar</a>' + (rol === "4" ? '' : '<a class="dropdown-item" href="javascript:void(0);"><i class="bx bx-trash me-1"></i> Borrar</a>') + '</div></div>';
                    }
                }
            },
        ],
        "fnRowCallback": function (nRow, aData, iDisplayIndex, iDisplayIndexFull) {
            $($(nRow).find("td")[3]).css('text-align', 'left');
        },
        "language": idioma_espanol,
        select: true
    });
    t_unidadmedida.on('draw.dt', function () {
        var PageInfo = $('#tabla_unidadmedida').DataTable().page.info();
        t_unidadmedida.column(0, { page: 'current' }).nodes().each(function (cell, i) {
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

function Registrar_UnidadMedida() {
    var unidadmedida = document.getElementById('txt_unidadmedida').value;
    var unidadmedidaabreviatura = document.getElementById('txt_unidadmedida_abreviatura').value;

    if (unidadmedida === '' || unidadmedidaabreviatura === '') {
        MensajeError(unidadmedida, unidadmedidaabreviatura, 'div_error');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/unidadmedida/controlador_registro_unidadmedida.php',
        type: 'POST',
        data: {
            unidadmedida: unidadmedida,
            unidadmedidaabreviatura: unidadmedidaabreviatura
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
                if (resp == 1) {
                    t_unidadmedida.ajax.reload();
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
                        text: 'Lo sentimos, parece que se han detectado errores. La unidad de medida ingresada ya se encuentra registrada.',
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

$('#tabla_unidadmedida').on('click', '.editar', function () {
    var data = t_unidadmedida.row($(this).parents('tr')).data();
    if (t_unidadmedida.row(this).child.isShown()) {
        var data = t_unidadmedida.row(this).data();
    }
    $("#modal_editar").modal({ backdrop: 'static', keyboard: false });
    $("#modal_editar").modal('show');

    document.getElementById('txtidunidadmedida').value = data.unidad_id;
    document.getElementById('txt_unidadmedida_editar').value = data.unidad_nombre;
    document.getElementById('txt_unidadmedida_abreviatura_editar').value = data.unidad_abreviatura;
    $("#cbm_estatus").selectpicker('val', data.unidad_estatus);

    document.getElementById('div_error_editar').style.display = "none";
});

function Editar_UnidadMedida() {
    var id = document.getElementById('txtidunidadmedida').value;
    var unidadmedida = document.getElementById('txt_unidadmedida_editar').value;
    var unidadmedidaabreviatura = document.getElementById('txt_unidadmedida_abreviatura_editar').value;
    var estatus = document.getElementById('cbm_estatus').value;

    if (id === '' || unidadmedida === '' || unidadmedidaabreviatura === '' || estatus === '') {
        MensajeError(unidadmedida,unidadmedidaabreviatura, 'div_error_editar');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/unidadmedida/controlador_editar_unidadmedida.php',
        type: 'POST',
        data: {
            id: id,
            unidadmedida: unidadmedida,
            unidadmedidaabreviatura: unidadmedidaabreviatura,
            estatus: estatus
        }
    }).done(function (resp) {
        if (isNaN(resp)) {
            document.getElementById('div_error_editar').style.display = "block";
            document.getElementById('div_error_editar').innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + resp;
            return swal({
                icon: 'error',
                text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
                button: 'Entendido',
            });
        } else {
            if (resp > 0) {
                document.getElementById('div_error_editar').style.display = "none";
                if (resp == 1) {
                    t_unidadmedida.ajax.reload();
                    $("#modal_editar").modal('hide');
                    return swal({
                        icon: 'success',
                        text: 'Éxito, no se ha detectado errores. El registro se actualizó correctamente.',
                        button: 'Entendido',
                    });
                } else {
                    return swal({
                        icon: 'warning',
                        text: 'Lo sentimos, parece que se han detectado errores. La unidad de medida ingresada ya se encuentra registrada.',
                        button: 'Entendido',
                    });
                }
            } else {
                return swal({
                    icon: 'error',
                    text: 'Lo sentimos, parece que se han detectado errores. La actualización no se pudo completar.',
                    button: 'Entendido',
                });
            }
        }
    });
}

function MensajeError(unidadmedida, unidadmedidaabreviatura, id) {
    var cadena = "";
    if (unidadmedida === "") {
        cadena += "El campo <strong>unidad de medida</strong> no debe quedar vac&#237;o.<br>"
    }

    if (unidadmedidaabreviatura === "") {
        cadena += "El campo <strong>abreviatura</strong> no debe quedar vac&#237;o.<br>"
    }

    document.getElementById(id).style.display = "block";
    document.getElementById(id).innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + cadena;
}

function LimpiarModal() {
    document.getElementById('txt_unidadmedida').value = "";
    document.getElementById('txt_unidadmedida_abreviatura').value = "";
}