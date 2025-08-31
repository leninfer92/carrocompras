var t_proveedor;
function listar_proveedor() {
    let rol = document.getElementById('txt_id_rol').value;
    t_proveedor = $("#tabla_proveedor").DataTable({
        "ordering": true,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/proveedor/controlador_proveedor_listar.php",
        },
        "columns": [
            { "defaultContent": "" },
            {
                "data": "proveedor_razonsocial",
                render: function (data, type, row) {
                    return '<strong>' + data + '</strong>';
                }
            },
            { "data": "persona" },
            { "data": "proveedor_contacto" },
            { "data": "proveedor_numcontacto" },
            { "data": "persona_tipodocumento" },
            { "data": "persona_nrodocumento" },
            {
                "data": "proveedor_estatus",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<span class="badge bg-label-primary me-1">' + data + '</span>';
                    } else {
                        return '<span class="badge bg-label-danger me-1">' + data + '</span>';
                    }
                }
            },
            {
                "data": "proveedor_estatus",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<div class="dropdown"><button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown"><i class="bx bx-dots-vertical-rounded"></i></button><div class="dropdown-menu"><a class="dropdown-item editar" href="javascript:void(0);"><i class="bx bx-edit-alt me-1"></i> Editar</a><hr><a class="dropdown-item-danger text-danger desactivar" href="javascript:void(0);"><i class="bx bx-x-circle me-1"></i> Desactivar proveedor</a></div></div>';
                    } else {
                        return '<div class="dropdown"><button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown"><i class="bx bx-dots-vertical-rounded"></i></button><div class="dropdown-menu"><a class="dropdown-item editar" href="javascript:void(0);"><i class="bx bx-edit-alt me-1"></i> Editar</a>' + (rol === "4" ? '' : '<a class="dropdown-item" href="javascript:void(0);"><i class="bx bx-trash me-1"></i> Borrar</a>') + '<hr><a class="dropdown-item-primary text-primary activar" href="javascript:void(0);"><i class="bx bx-check-circle me-1"></i> Activar proveedor</a></div></div>';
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
    t_proveedor.on('draw.dt', function () {
        var PageInfo = $('#tabla_proveedor').DataTable().page.info();
        t_proveedor.column(0, { page: 'current' }).nodes().each(function (cell, i) {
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

function Registrar_Proveedor() {
    var nombre = document.getElementById('txtnombre').value;
    var apepat = document.getElementById('txtapepat').value;
    var apemat = document.getElementById('txtapemat').value;
    var razonsocial = document.getElementById('txtrazonsocial').value;
    var nomcontacto = document.getElementById('txtnomcontacto').value;
    var numcontacto = document.getElementById('txtnumcontacto').value;
    var tdocumento = document.getElementById('cbm_tdocumento').value;
    var ndocumento = document.getElementById('txtnro').value;
    var sexo = document.getElementById('cbm_sexo').value;
    var telefono = document.getElementById('txttelefono').value;

    if (nombre === '' || apepat === '' || apemat === '' || razonsocial === '' || nomcontacto === '' || numcontacto === '' || tdocumento === '' || ndocumento === '' || sexo === '' || telefono === '') {
        MensajeError(nombre, apepat, apemat, razonsocial, nomcontacto, numcontacto, tdocumento, ndocumento, sexo, telefono, 'div_error');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/proveedor/controlador_registro_proveedor.php',
        type: 'POST',
        data: {
            nombre: nombre,
            apepat: apepat,
            apemat: apemat,
            razonsocial: razonsocial,
            nomcontacto: nomcontacto,
            numcontacto: numcontacto,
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
                    t_proveedor.ajax.reload();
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
                        text: 'Lo sentimos, parece que se han detectado errores. El proveedor ingresado ya se encuentra registrado.',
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

$('#tabla_proveedor').on('click', '.activar', function () {
    var data = t_proveedor.row($(this).parents('tr')).data();
    if (t_proveedor.row(this).child.isShown()) {
        var data = t_proveedor.row(this).data();
    }

    swal({
        icon: 'warning',
        text: '¿Desea activar al proveedor?',
        buttons: ['Cancelar', 'Sí, actívalo']
    }).then((result) => {
        if (result) {
            Editar_Estatus_Proveedor(data.proveedor_id,'ACTIVO');
        }
    });
});

$('#tabla_proveedor').on('click', '.desactivar', function () {
    var data = t_proveedor.row($(this).parents('tr')).data();
    if (t_proveedor.row(this).child.isShown()) {
        var data = t_proveedor.row(this).data();
    }

    swal({
        icon: 'warning',
        text: '¿Desea desactivar al proveedor?',
        buttons: ['Cancelar', 'Sí, desactívalo']
    }).then((result) => {
        if (result) {
            Editar_Estatus_Proveedor(data.proveedor_id,'INACTIVO');
        }
    });
});

function Editar_Estatus_Proveedor(idproveedor,estatus){
    $.ajax({
        url: '../controlador/proveedor/controlador_editarestatus_proveedor.php',
        type: 'POST',
        data: {
            idproveedor: idproveedor,
            estatus: estatus,
        }
    }).done(function(resp){
        if(resp > 0){
            if(estatus == "ACTIVO"){
                swal({
                    icon: 'success',
                    text: 'Éxito, no se ha detectado errores. Proveedor activado.',
                    button: 'Entendido',
                });
            }else{
                swal({
                    icon: 'success',
                    text: 'Éxito, no se ha detectado errores. Proveedor desactivado.',
                    button: 'Entendido',
                });
            }
            t_proveedor.ajax.reload();
        }else{
            return swal({
                icon: 'error',
                text: 'Lo sentimos, parece que se han detectado errores. No se puso actualizar el dato.',
                button: 'Entendido',
            });
        }
    });
}

function MensajeError(nombre, apepat, apemat, razonsocial, nomcontacto, numcontacto, tdocumento, ndocumento, sexo, telefono, id) {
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

    if (razonsocial === "") {
        cadena += "El campo <strong>raz&#243;n social</strong> no debe quedar vac&#237;o.<br>"
    }

    if (nomcontacto === "") {
        cadena += "El campo <strong>nombre de contacto</strong> no debe quedar vac&#237;o.<br>"
    }

    if (numcontacto === "") {
        cadena += "El campo <strong>n° de contacto</strong> no debe quedar vac&#237;o.<br>"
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
    document.getElementById('txtrazonsocial').value = "";
    document.getElementById('txtnomcontacto').value = "";
    document.getElementById('txtnumcontacto').value = "";
    document.getElementById('txtnro').value = "";
    document.getElementById('txttelefono').value = "";
}

$('#tabla_proveedor').on('click', '.editar', function () {
    var data = t_proveedor.row($(this).parents('tr')).data();
    if (t_proveedor.row(this).child.isShown()) {
        var data = t_proveedor.row(this).data();
    }
    $("#modal_editar").modal({ backdrop: 'static', keyboard: false });
    $("#modal_editar").modal('show');

    document.getElementById('txtid_editar').value = data.proveedor_id;
    document.getElementById('txtrazonsocial_editar').value = data.proveedor_razonsocial;
    document.getElementById('txtnomcontacto_editar').value = data.proveedor_contacto;
    document.getElementById('txtnumcontacto_editar').value = data.proveedor_numcontacto;

    document.getElementById('div_error_editar').style.display = "none";
});

function Editar_Proveedor(){
    var idproveedor = document.getElementById('txtid_editar').value;
    var razonsocial = document.getElementById('txtrazonsocial_editar').value;
    var nomcontacto = document.getElementById('txtnomcontacto_editar').value;
    var numcontacto = document.getElementById('txtnumcontacto_editar').value;

    if (idproveedor === '' || razonsocial === '' || nomcontacto === '' || numcontacto === '') {
        MensajeErrorEditar(razonsocial, nomcontacto, numcontacto, 'div_error_editar');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/proveedor/controlador_editar_proveedor.php',
        type: 'POST',
        data: {
            idproveedor: idproveedor,
            razonsocial: razonsocial,
            nomcontacto: nomcontacto,
            numcontacto: numcontacto,
        }
    }).done(function(resp){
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
                    t_proveedor.ajax.reload();
                    $("#modal_editar").modal('hide');
                    swal({
                        icon: 'success',
                        text: 'Éxito, no se ha detectado errores. El registro se actualizó correctamente.',
                        button: 'Entendido',
                    });
                    TraerDatosUsuario();
                } else {
                    return swal({
                        icon: 'warning',
                        text: 'Lo sentimos, parece que se han detectado errores. El proveedor ingresado ya se encuentra registrado.',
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

function MensajeErrorEditar(razonsocial, nomcontacto, numcontacto, id) {
    var cadena = "";
    if (razonsocial === "") {
        cadena += "El campo <strong>raz&#243;n social</strong> no debe quedar vac&#237;o.<br>"
    }

    if (nomcontacto === "") {
        cadena += "El campo <strong>nombre de contacto</strong> no debe quedar vac&#237;o.<br>"
    }

    if (numcontacto === "") {
        cadena += "El campo <strong>n° de contacto</strong> no debe quedar vac&#237;o.<br>"
    }

    document.getElementById(id).style.display = "block";
    document.getElementById(id).innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + cadena;
}