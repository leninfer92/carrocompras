var t_categoria;
function listar_categoria() {
    let rol = document.getElementById('txt_id_rol').value;
    t_categoria = $("#tabla_categoria").DataTable({
        "ordering": true,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/categoria/controlador_categoria_listar.php",
        },
        "columns": [
            { "defaultContent": "" },
            {
                "data": "categoria_nombre",
                render: function (data, type, row) {
                    return '<strong>' + data + '</strong>';
                }
            },
            { "data": "categoria_fregistro" },
            {
                "data": "categoria_estatus",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<span class="badge bg-label-primary me-1">' + data + '</span>';
                    } else {
                        return '<span class="badge bg-label-danger me-1">' + data + '</span>';
                    }
                }
            },
            {
                "data": "categoria_estatus",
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
            $($(nRow).find("td")[4]).css('text-align', 'left');
        },
        "language": idioma_espanol,
        select: true
    });
    t_categoria.on('draw.dt', function () {
        var PageInfo = $('#tabla_categoria').DataTable().page.info();
        t_categoria.column(0, { page: 'current' }).nodes().each(function (cell, i) {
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

function Registrar_Categoria() {
    var categoria = document.getElementById('txt_categoria').value;

    if (categoria === '') {
        MensajeError(categoria, 'div_error');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/categoria/controlador_registro_categoria.php',
        type: 'POST',
        data: {
            categoria: categoria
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
                    t_categoria.ajax.reload();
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
                        text: 'Lo sentimos, parece que se han detectado errores. La categoria ingresada ya se encuentra registrada.',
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

$('#tabla_categoria').on('click', '.editar', function () {
    var data = t_categoria.row($(this).parents('tr')).data();
    if (t_categoria.row(this).child.isShown()) {
        var data = t_categoria.row(this).data();
    }
    $("#modal_editar").modal({ backdrop: 'static', keyboard: false });
    $("#modal_editar").modal('show');

    document.getElementById('txtidcategoria').value = data.categoria_id;
    document.getElementById('txt_categoria_editar').value = data.categoria_nombre;
    $("#cbm_estatus").selectpicker('val', data.categoria_estatus);

    document.getElementById('div_error_editar').style.display = "none";
});

function Editar_Categoria() {
    var id = document.getElementById('txtidcategoria').value;
    var categoria = document.getElementById('txt_categoria_editar').value;
    var estatus = document.getElementById('cbm_estatus').value;

    if (id === '' || categoria === '' || estatus === '') {
        MensajeError(categoria, 'div_error_editar');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/categoria/controlador_editar_categoria.php',
        type: 'POST',
        data: {
            id: id,
            categoria: categoria,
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
                    t_categoria.ajax.reload();
                    $("#modal_editar").modal('hide');
                    return swal({
                        icon: 'success',
                        text: 'Éxito, no se ha detectado errores. El registro se actualizó correctamente.',
                        button: 'Entendido',
                    });
                } else {
                    return swal({
                        icon: 'warning',
                        text: 'Lo sentimos, parece que se han detectado errores. La categor&#237;a ingresada ya se encuentra registrada.',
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

function MensajeError(categoria, id) {
    var cadena = "";
    if (categoria === "") {
        cadena += "El campo <strong>categor&#237;a</strong> no debe quedar vac&#237;o.<br>"
    }

    document.getElementById(id).style.display = "block";
    document.getElementById(id).innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + cadena;
}

function LimpiarModal() {
    document.getElementById('txt_categoria').value = "";
}