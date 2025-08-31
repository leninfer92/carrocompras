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
        } else {
            document.getElementById('cbm_cliente').innerHTML = "No se encontraron datos.";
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

function AgregarProducto() {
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
    $("#tablabody_detalleproforma").append(datos_agregar);
    ActualizarEstadoBoton();
    SumarTotalNeto();
}

function VerificarId(id) {
    let idverificar = document.querySelectorAll('#tablabody_detalleproforma td[for="id"]');
    return [].filter.call(idverificar, td => td.textContent === id).length === 1;
}


function Remove(t) {
    var td = t.parentNode;
    var tr = td.parentNode;
    var table = tr.parentNode;
    table.removeChild(tr);
    ActualizarEstadoBoton();
    SumarTotalNeto();
}

function ActualizarEstadoBoton() {
    var filas = $("#tablabody_detalleproforma tr").length;
    var botonNuevoRegistro = document.getElementById('imprimir');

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

    $("#tablabody_detalleproforma tr").each(function () {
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

$('#imprimir').on('click', function () {
    var productosData = obtenerDatosProductosDetalleProforma();
    var clienteId = $('#cbm_cliente').val();

    if (productosData && productosData.length > 0) {
        var ancho = screen.availWidth;
        var alto = screen.availHeight;
        var productosJSON = encodeURIComponent(JSON.stringify(productosData));

        var url = "../mpdf/reportes/generar_proforma.php?productos=" + productosJSON +
            "&subtotal=" + calcularSubtotal() +
            "&impuestototal=" + calcularImpuestoTotal() +
            "&totalGeneral=" + calcularTotalGeneral() +
            "&clienteId=" + clienteId;

        window.open(url, "Reporte Proforma", "scrollbars=NO,width=" + ancho + ",height=" + alto);
    } else {
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. El detalle proforma no puede quedar vacío.',
            button: 'Entendido',
        });
    }
});

function obtenerDatosProductosDetalleProforma() {
    var productosData = [];

    $('#tabla_detalleproforma tbody tr').each(function () {
        var producto = {
            item: $(this).find('td:eq(0)').text(),
            descripcion: $(this).find('td:eq(1)').text(),
            cantidad: $(this).find('td:eq(2)').text(),
            precio: $(this).find('td:eq(3)').text(),
            subtotal: $(this).find('td:eq(4)').text()
        };

        productosData.push(producto);
    });

    return productosData;
}

function calcularSubtotal() {
    let arreglo_subtotal = [];
    let count = 0;
    let subtotal = 0;

    $("#tablabody_detalleproforma tr").each(function () {
        let valorSubtotal = parseFloat($(this).find('td').eq(4).text().replace('$', '')) || 0;
        arreglo_subtotal.push(valorSubtotal);
        count++;
    });

    for (let i = 0; i < count; i++) {
        subtotal += arreglo_subtotal[i];
    }

    return subtotal.toFixed(2);
}

function calcularImpuestoTotal() {
    let tipo = document.getElementById('cbm_tcomprobante').value;
    let impuesto = parseFloat(document.getElementById('txtimpuesto').value) || 0;
    let subtotal = parseFloat(calcularSubtotal()) || 0;

    if (tipo == 'FACTURA') {
        return (subtotal * (impuesto / 100)).toFixed(2);
    }else{
        return 0;
    }
}

function calcularTotalGeneral() {
    let tipo = document.getElementById('cbm_tcomprobante').value;
    let subtotal = parseFloat(calcularSubtotal()) || 0;
    let impuestototal = parseFloat(calcularImpuestoTotal()) || 0;

    if (tipo == 'FACTURA') {
        return (subtotal + impuestototal).toFixed(2);
    } else {
        return subtotal.toFixed(2);
    }
}