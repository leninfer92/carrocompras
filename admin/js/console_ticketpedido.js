var t_ticketpedido;
function listar_ticketpedido() {
    t_ticketpedido = $("#tabla_ticketpedido").DataTable({
        "ordering": true,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/ticketpedido/controlador_ticketpedido_listar.php"
        },
        "columns": [
            { "defaultContent": "" },
            {
                "data": null,
                render: function (data, type, row) {
                    return '<strong>' + row.apellidos_cliente + ' ' + row.nombres_cliente + '</strong>';
                }
            },
            { "data": "cedula_cliente" },
            { "data": "telefono_cliente" },
            { "data": "metodo_envio" },
            { "data": "forma_pago" },
            { "data": "nro_ticket" },
            { "data": "fecha_registro" },
            { 
                "data": "total_pedido",
                render: function(data, type, row) {
                    return '$ ' + data;
                }
            },
            {
                "data": "estado",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<span class="badge bg-label-primary me-1">' + data + '</span>';
                    } else {
                        return '<span class="badge bg-label-danger me-1">' + data + '</span>';
                    }
                }
            },
            {
                "data": "estado",
                render: function (data, type, row) {
                    let anularOption = data === "ANULADO" ? '' : '<a class="dropdown-item anular" href="javascript:void(0);"><i class="bx bx-x-circle me-1"></i> Anular</a>';
                    return '<div class="dropdown">' +
                            '<button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown">' +
                            '<i class="bx bx-dots-vertical-rounded"></i></button>' +
                            '<div class="dropdown-menu">' +
                            '<a class="dropdown-item detalles" href="javascript:void(0);"><i class="bx bx-detail me-1"></i> Detalles</a>' +
                            anularOption +
                            '</div></div>';
                }
            },
        ],
        "fnRowCallback": function (nRow, aData, iDisplayIndex, iDisplayIndexFull) {
            $($(nRow).find("td")[4]).css('text-align', 'left');
        },
        "language": idioma_espanol,
        select: true
    });
    t_ticketpedido.on('draw.dt', function () {
        var PageInfo = $('#tabla_ticketpedido').DataTable().page.info();
        t_ticketpedido.column(0, { page: 'current' }).nodes().each(function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        });
    });
}

function cargar_detalles_ticket(id) {
    var t_detalles = $("#tabla_detalles").DataTable({
        "ordering": false,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/ticketpedido/controlador_ticketpedido_detalles.php",
            "data": {
                "ticket_id": id
            }
        },
        "columns": [
            { "defaultContent": "" },
            { "data": "nombre_producto" },
            { 
                "data": "precio",
                render: function(data, type, row) {
                    return '$ ' + data;
                }
            },
            { "data": "cantidad" },
            { "data": "talla" },
            { 
                "data": null,
                render: function(data, type, row) {
                    var subtotal = parseFloat(row.precio) * parseInt(row.cantidad);
                    return '$ ' + subtotal.toFixed(2);
                }
            }
        ],
        "language": idioma_espanol,
        "footerCallback": function(row, data, start, end, display) {
            var api = this.api();
            var total = data.reduce(function(sum, item) {
                return sum + (parseFloat(item.precio) * parseInt(item.cantidad));
            }, 0);
            $(api.column(5).footer()).html('Total: $ ' + total.toFixed(2));
        }
    });
    t_detalles.on('draw.dt', function() {
        var PageInfo = $('#tabla_detalles').DataTable().page.info();
        t_detalles.column(0, { page: 'current' }).nodes().each(function(cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        });
    });
}

$('#tabla_ticketpedido').on('click', '.detalles', function () {
    var data = t_ticketpedido.row($(this).parents('tr')).data();
    if (t_ticketpedido.row(this).child.isShown()) {
        var data = t_ticketpedido.row(this).data();
    }
    $("#modal_detalles").modal({ backdrop: 'static', keyboard: false });
    $("#modal_detalles").modal('show');
    var id = data.ticket_id;
    cargar_detalles_ticket(id);
});

$('#tabla_ticketpedido').on('click', '.anular', function () {
    var data = t_ticketpedido.row($(this).parents('tr')).data();
    if (t_ticketpedido.row(this).child.isShown()) {
        var data = t_ticketpedido.row(this).data();
    }
    return swal({
        icon: 'warning',
        title: 'Desea anular el ticket.',
        text: 'Una vez anulado, no se podra revertir el proceso.',
        buttons: ['Cancelar', 'Anular ticket']
    }).then((result) => {
        if (result) {
            $.ajax({
                url: '../controlador/ticketpedido/controlador_ticketpedido_anular.php',
                type: 'POST',
                data: {
                    idticket: data.ticket_id
                }
            }).done(function (resp) {
                if (resp > 0) {
                    t_ticketpedido.ajax.reload();
                    return swal({
                        icon: 'success',
                        text: 'Éxito, no se ha detectado errores. El ticket fue anulado exitosamente.',
                        button: 'Entendido',
                    });
                } else {
                    return swal({
                        icon: 'error',
                        text: 'Lo sentimos, parece que se han detectado errores. No se realizó la anulación del ticket.',
                        button: 'Entendido',
                    });
                }
            });
        }
    });
});