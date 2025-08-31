var t_venta;
function listar_venta() {
    var fechainicio = document.getElementById('txt_fechainicio').value;
    var fechafin = document.getElementById('txt_fechafin').value;

    if(fechainicio > fechafin){
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. La fecha de inicio debe ser menor a la fecha de fin.',
            button: 'Entendido',
        });
    }
    
    t_venta = $("#tabla_venta").DataTable({
        "ordering": true,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/venta/controlador_venta_listar.php",
            data: {
                fechainicio: fechainicio,
                fechafin: fechafin
            }
        },
        "columns": [
            { "defaultContent": "" },
            { "data": "usuario_nombre" },
            {
                "data": "cliente",
                render: function (data, type, row) {
                    return '<strong>' + data + '</strong>';
                }
            },
            { "data": "venta_tipocomprobante" },
            {
                "data": "venta_seriecomprobante",
                render: function (data, type, row) {
                    // Concatenar "venta_seriecomprobante" con "venta_numcomprobante"
                    return data + '-' + row.venta_numcomprobante;
                }
            },
            { "data": "venta_fecha" },
            { "data": "venta_impuesto" },
            { "data": "venta_total" },
            {
                "data": "venta_estatus",
                render: function (data, type, row) {
                    if (data === "INGRESADO") {
                        return '<span class="badge bg-label-primary me-1">' + data + '</span>';
                    } else {
                        return '<span class="badge bg-label-danger me-1">' + data + '</span>';
                    }
                }
            },
            {
                "data": "venta_estatus",
                render: function (data, type, row) {
                    return '<div class="dropdown"><button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown"><i class="bx bx-dots-vertical-rounded"></i></button><div class="dropdown-menu"><a class="dropdown-item imprimir" href="javascript:void(0);"><i class="bx bx-printer me-1"></i> Imprimir</a></div></div>';
                }
            },
        ],
        "fnRowCallback": function (nRow, aData, iDisplayIndex, iDisplayIndexFull) {
            $($(nRow).find("td")[4]).css('text-align', 'left');
        },
        "language": idioma_espanol,
        select: true
    });
    t_venta.on('draw.dt', function () {
        var PageInfo = $('#tabla_venta').DataTable().page.info();
        t_venta.column(0, { page: 'current' }).nodes().each(function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        });
    });
}

$('#tabla_venta').on('click', '.imprimir', function () {
    var data = t_venta.row($(this).parents('tr')).data();
    if (t_venta.row(this).child.isShown()) {
        var data = t_venta.row(this).data();
    }
    var ancho = screen.availWidth;
    var alto = screen.availHeight;
    window.open("../mpdf/reportes/generar_venta.php?codigo=" + parseInt(data.venta_id) + "#zoom=100", "Reporte Venta", "scrollbars=NO,width=" + ancho + ",height=" + alto);
});

$('#tabla_venta').on('click', '.anular', function () {
    var data = t_venta.row($(this).parents('tr')).data();
    if (t_venta.row(this).child.isShown()) {
        var data = t_venta.row(this).data();
    }
    return swal({
        icon: 'warning',
        title: 'Desea anular la venta.',
        text: 'Una vez anulado, no se podra revertir el proceso.',
        buttons: ['Cancelar', 'Anular venta']
    }).then((result) => {
        if (result) {
            $.ajax({
                url: '../controlador/venta/controlador_anular_venta.php',
                type: 'POST',
                data: {
                    idventa: data.venta_id,
                }
            }).done(function (resp) {
                if (resp > 0) {
                    t_venta.ajax.reload();
                    return swal({
                        icon: 'success',
                        text: 'Éxito, no se ha detectado errores. La venta fue anulada exitosamente.',
                        button: 'Entendido',
                    });
                } else {
                    return swal({
                        icon: 'error',
                        text: 'Lo sentimos, parece que se han detectado errores. No se realizó la anulación de la venta.',
                        button: 'Entendido',
                    });
                }
            });
        }
    });
});

function ListarClienteCombo() {
    $.ajax({
        url: '../controlador/venta/controlador_cliente_combolistar.php',
        type: 'POST',
    }).done(function (resp) {
        var data = JSON.parse(resp);
        var cadena = "";
        if (data.length > 0) {
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i][0] + "'>" + data[i][1] + ' - ' + data[i][2] + "</option>";
            }
            document.getElementById('cbm_cliente').innerHTML = cadena;
            $('#cbm_cliente').selectpicker('refresh');
            //document.getElementById('cbm_categoria_editar').innerHTML = cadena;
            //$('#cbm_categoria_editar').selectpicker('refresh');
        } else {
            document.getElementById('cbm_cliente').innerHTML = "No se encontraron datos.";
            //document.getElementById('cbm_categoria_editar').innerHTML = "No se encontraron datos.";
        }
    });
}

var arreglo_stock = new Array();
var arreglo_precio = new Array();
function ListarProductoCombo() {
    $.ajax({
        url: '../controlador/venta/controlador_producto_combolistar.php',
        type: 'POST',
    }).done(function (resp) {
        var data = JSON.parse(resp);
        var cadena = "";
        if (data.length > 0) {
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i][0] + "'>" + data[i][1] + "</option>";
                arreglo_stock[data[i][0]] = data[i][2];
                arreglo_precio[data[i][0]] = data[i][3];
            }
            document.getElementById('cbm_producto').innerHTML = cadena;
            $('#cbm_producto').selectpicker('refresh');
            document.getElementById('txtstockactual').value = data[0][2];
            document.getElementById('txtprecio').value = data[0][3];
        } else {
            document.getElementById('cbm_producto').innerHTML = "No se encontraron datos.";
        }
    });
}

function AgregarProducto_DetalleVenta() {
    let idproducto = document.getElementById('cbm_producto').value;
    let producto = $("#cbm_producto option:selected").text();
    let cantidad = document.getElementById('txtcantidad').value;
    let stockactual = document.getElementById('txtstockactual').value;
    let precio = document.getElementById('txtprecio').value;
    let subtotal = (precio * cantidad) || 0;

    if (precio === '') {
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. El precio no debe quedar vacío.',
            button: 'Entendido',
        });
    }

    if (cantidad === '') {
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. La cantidad no debe quedar vacío.',
            button: 'Entendido',
        });
    }

    if (parseFloat(stockactual) < parseInt(cantidad)) {
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. El producto no tiene el stock suficiente.',
            button: 'Entendido',
        });
    }

    if (parseFloat(precio) < 0.1) {
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. El precio debe ser mayor a 0.',
            button: 'Entendido',
        });
    }

    if (parseInt(cantidad) < 1) {
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. La cantidad debe ser mayor a 0.',
            button: 'Entendido',
        });
    }

    if (VerificarId(idproducto)) {
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. El producto ya fue ingresado a la tabla.',
            button: 'Entendido',
        });
    }

    let datos_agregar = "<tr>";
    datos_agregar += "<td for = 'id'>" + idproducto + "</td>";
    datos_agregar += "<td><strong>" + producto + "</strong></td>";
    datos_agregar += "<td>" + cantidad + "</td>";
    datos_agregar += "<td>$" + parseFloat(precio).toFixed(2) + "</td>";
    datos_agregar += "<td>$" + subtotal.toFixed(2) + "</td>";
    datos_agregar += "<td><button type='button' class='btn btn-icon btn-danger' onclick='Remove(this)'><span class='tf-icons bx bx-trash'></span></button></td>";
    datos_agregar += "</tr>";
    $("#tablabody_detalleventa").append(datos_agregar);
    ActualizarEstadoBotonNuevoRegistro();
    SumarTotalNeto();

    document.getElementById('txtcantidad').value = '';
}

function VerificarId(id) {
    let idverificar = document.querySelectorAll('#tablabody_detalleventa td[for="id"]');
    return [].filter.call(idverificar, td => td.textContent === id).length === 1;
}


function Remove(t) {
    var td = t.parentNode;
    var tr = td.parentNode;
    var table = tr.parentNode;
    table.removeChild(tr);
    ActualizarEstadoBotonNuevoRegistro();
    SumarTotalNeto();
}

function ActualizarEstadoBotonNuevoRegistro() {
    var filas = $("#tablabody_detalleventa tr").length;
    var botonNuevoRegistro = document.getElementById('btnNuevoRegistro');

    if (filas > 0) {
        botonNuevoRegistro.disabled = false;
    } else {
        botonNuevoRegistro.disabled = true;
    }
}

function SumarTotalNeto() {
    let arreglo_subtotal = [];
    let count = 0;
    let subtotal = 0;
    let impuesto = parseFloat(document.getElementById('txtimpuesto').value) || 0;
    let impuestototal = 0;

    $("#tablabody_detalleventa tr").each(function () {
        let valorSubtotal = parseFloat($(this).find('td').eq(4).text().replace('$', '')) || 0;
        arreglo_subtotal.push(valorSubtotal);
        count++;
    });

    for (let i = 0; i < count; i++) {
        subtotal += arreglo_subtotal[i];
    }

    impuestototal = parseFloat(subtotal * (impuesto / 100)) || 0;

    let tipo = document.getElementById('cbm_tcomprobante').value;
    if (tipo == 'FACTURA') {
        $("#lbl_subtotal").html("$" + subtotal.toFixed(2));
        $("#lbl_impuesto").html("$" + impuestototal.toFixed(2));

        let totalGeneral = subtotal + impuestototal;
        $("#lbl_total").html("$" + totalGeneral.toFixed(2));
    } else {
        $("#lbl_subtotal").html("$" + subtotal.toFixed(2));
        $("#lbl_impuesto").html("$" + 0.00);

        let totalGeneral = subtotal;
        $("#lbl_total").html("$" + totalGeneral.toFixed(2));
    }
}

function Registrar_Venta() {
    let count = 0;
    $("#tablabody_detalleventa tr").each(function () {
        count++;
    });

    if (count == 0) {
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. El detalle de la venta no debe quedar vacío.',
            button: 'Entendido',
        });
    }

    let tcomprobante = document.getElementById('cbm_tcomprobante').value;
    let scomprobante = document.getElementById('txtsercomprobante').value;
    let ncomprobante = document.getElementById('txtnrocomprobante').value;
    let porcentaje = document.getElementById('txtimpuesto').value;
    let subtotal = document.getElementById('lbl_subtotal').innerText.substring(1);
    let impuesto = document.getElementById('lbl_impuesto').innerText.substring(1);
    let total = document.getElementById('lbl_total').innerText.substring(1);
    let idcliente = document.getElementById('cbm_cliente').value;
    let idusuario = document.getElementById('txt_id_usuario').value;

    if (scomprobante === '') {
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. La serie comprobante no debe quedar vacío.',
            button: 'Entendido',
        });
    }

    if (ncomprobante === '') {
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. El numero comprobante no debe quedar vacío.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/venta/controlador_registro_venta.php',
        type: 'POST',
        data: {
            tcomprobante: tcomprobante,
            scomprobante: scomprobante,
            ncomprobante: ncomprobante,
            porcentaje: porcentaje,
            subtotal: subtotal,
            impuesto: impuesto,
            total: total,
            idcliente: idcliente,
            idusuario: idusuario
        }
    }).done(function (resp) {
        console.log(resp);
        if (resp > 0) {
            Registrar_Detalle_Venta(parseInt(resp));
        } else {
            return swal({
                icon: 'error',
                text: 'Lo sentimos, parece que se han detectado errores. El registro no se pudo completar.',
                button: 'Entendido',
            });
        }
    });
}

function Registrar_Detalle_Venta(id) {
    let count = 0;
    let arreglo_producto = new Array();
    let arreglo_cantidad = new Array();
    let arreglo_precio = new Array();

    $("#tablabody_detalleventa tr").each(function () {
        arreglo_producto.push($(this).find('td').eq(0).text());
        arreglo_cantidad.push($(this).find('td').eq(2).text());
        arreglo_precio.push(parseFloat($(this).find('td').eq(3).text().slice(1)));
        count++;
    });

    if (count == 0) {
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. El detalle de la venta no debe quedar vacío.',
            button: 'Entendido',
        });
    }

    let producto = arreglo_producto.toString();
    let cantidad = arreglo_cantidad.toString();
    let precio = arreglo_precio.toString();

    $.ajax({
        url: '../controlador/venta/controlador_registro_detalle_venta.php',
        type: 'POST',
        data: {
            id: id,
            producto: producto,
            cantidad: cantidad,
            precio: precio
        }
    }).done(function (resp) {
        if (resp > 0) {
            return swal({
                icon: 'success',
                text: 'Datos correctos, nueva venta registrada.',
                buttons: ['Cancelar', 'Imprimir reporte']
            }).then((result) => {
                if (result) {
                    var ancho = screen.availWidth;
                    var alto = screen.availHeight;
                    window.open("../mpdf/reportes/generar_venta.php?codigo=" + parseInt(id) + "#zoom=100", "Reporte Ingreso", "scrollbars=NO,width=" + ancho + ",height=" + alto);
                    cargar_contenido('contenido_principal', 'venta/vista_mantenimiento_venta.php');
                }else{
                    cargar_contenido('contenido_principal', 'venta/vista_mantenimiento_venta.php');
                }
            });
        } else {
            return swal({
                icon: 'error',
                text: 'Lo sentimos, parece que se han detectado errores. El registro no se pudo completar.',
                button: 'Entendido',
            });
        }
    });
}