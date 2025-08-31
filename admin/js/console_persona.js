var t_persona;
function listar_persona() {
    let rol = document.getElementById('txt_id_rol').value;
    t_persona = $("#tabla_persona").DataTable({
        "ordering": true,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/persona/controlador_persona_listar.php",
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
                "data": "persona_estatus",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<span class="badge bg-label-primary me-1">' + data + '</span>';
                    } else {
                        return '<span class="badge bg-label-danger me-1">' + data + '</span>';
                    }
                }
            },
            {
                "data": "persona_estatus",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<div class="dropdown"><button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown"><i class="bx bx-dots-vertical-rounded"></i></button><div class="dropdown-menu"><a class="dropdown-item editar" href="javascript:void(0);"><i class="bx bx-edit-alt me-1"></i> Editar</a></div></div>';
                    } else {
                        return '<div class="dropdown"><button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown"><i class="bx bx-dots-vertical-rounded"></i></button><div class="dropdown-menu"><a class="dropdown-item editar" href="javascript:void(0);"><i class="bx bx-edit-alt me-1"></i> Editar</a>' + (rol === "4" ? '' : '<a class="dropdown-item borrar" href="javascript:void(0);"><i class="bx bx-trash me-1"></i> Borrar</a>') + '</div></div>';
                    }
                }
            },
        ],
        "fnRowCallback": function (nRow, aData, iDisplayIndex, iDisplayIndexFull) {
            $($(nRow).find("td")[7]).css('text-align', 'left');
        },
        "language": idioma_espanol,
        select: true
    });
    t_persona.on('draw.dt', function () {
        var PageInfo = $('#tabla_persona').DataTable().page.info();
        t_persona.column(0, { page: 'current' }).nodes().each(function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        });
    });
}

$('#tabla_persona').on('click', '.editar', function () {
    var data = t_persona.row($(this).parents('tr')).data();
    if (t_persona.row(this).child.isShown()) {
        var data = t_persona.row(this).data();
    }
    $("#modal_editar").modal({ backdrop: 'static', keyboard: false });
    $("#modal_editar").modal('show');

    document.getElementById('txtid_editar').value = data.persona_id;
    document.getElementById('txtnombre_editar').value = data.persona_nombre;
    document.getElementById('txtapepat_editar').value = data.persona_apepat;
    document.getElementById('txtapemat_editar').value = data.persona_apemat;
    $("#cbm_tdocumento_editar").selectpicker('val', data.persona_tipodocumento);
    document.getElementById('txtnro_editar_actual').value = data.persona_nrodocumento;
    document.getElementById('txtnro_editar_nuevo').value = data.persona_nrodocumento;
    $("#cbm_sexo_editar").selectpicker('val', data.persona_sexo);
    document.getElementById('txttelefono_editar').value = data.persona_telefono;
    $("#cbm_estado_editar").selectpicker('val', data.persona_estatus);

    document.getElementById('div_error_editar').style.display = "none";
});

function AbrirModal() {
    $("#modal_registro").modal({ backdrop: 'static', keyboard: false });
    $("#modal_registro").modal('show');
    document.getElementById('div_error').style.display = "none";
    LimpiarModal();
}

function Registrar_Persona() {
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
        url: '../controlador/persona/controlador_registro_persona.php',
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
                    t_persona.ajax.reload();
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
                        text: 'Lo sentimos, parece que se han detectado errores. La persona ingresada ya se encuentra registrada.',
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

function Editar_Persona() {
    var id = document.getElementById('txtid_editar').value;
    var nombre = document.getElementById('txtnombre_editar').value;
    var apepat = document.getElementById('txtapepat_editar').value;
    var apemat = document.getElementById('txtapemat_editar').value;
    var tdocumento = document.getElementById('cbm_tdocumento_editar').value;
    var ndocumentoactual = document.getElementById('txtnro_editar_actual').value;
    var ndocumentonuevo = document.getElementById('txtnro_editar_nuevo').value;
    var sexo = document.getElementById('cbm_sexo_editar').value;
    var telefono = document.getElementById('txttelefono_editar').value;
    var estatus = document.getElementById('cbm_estado_editar').value;

    if (id === '' || nombre === '' || apepat === '' || apemat === '' || tdocumento === '' || ndocumentonuevo === '' || sexo === '' || telefono === '' || estatus === '') {
        MensajeError(nombre, apepat, apemat, tdocumento, ndocumentonuevo, sexo, telefono, 'div_error_editar');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/persona/controlador_editar_persona.php',
        type: 'POST',
        data: {
            id: id,
            nombre: nombre,
            apepat: apepat,
            apemat: apemat,
            tdocumento: tdocumento,
            ndocumentoactual: ndocumentoactual,
            ndocumentonuevo: ndocumentonuevo,
            sexo: sexo,
            telefono: telefono,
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
                document.getElementById('div_error_editar').innerHTML = "";
                if (resp == 1) {
                    t_persona.ajax.reload();
                    $("#modal_editar").modal('hide');
                    return swal({
                        icon: 'success',
                        text: 'Éxito, no se ha detectado errores. El registro se actualizó correctamente.',
                        button: 'Entendido',
                    });
                } else {
                    return swal({
                        icon: 'warning',
                        text: 'Lo sentimos, parece que se han detectado errores. La persona ingresada ya se encuentra registrada.',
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