var t_reporte;
function listar_reporte() {
    t_reporte = $("#tabla_reporte").DataTable({
        "ordering": true,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/reporte/controlador_reporte_listar.php"
        },
        "columns": [
            { "defaultContent": "" },
            {
                "data": "reporte_modulo",
                render: function (data, type, row) {
                    return '<strong>' + data + '</strong>';
                }
            },
            { "data": "reporte_tipo" },
            { 
                "defaultContent": "<i class='bx bxs-file-pdf reporte-pdf' style='font-size: 40px; cursor: pointer; color: #ff5757;'></i>",
                "orderable": false,
                "searchable": false
            }
        ],
        "fnRowCallback": function (nRow, aData, iDisplayIndex, iDisplayIndexFull) {
            $($(nRow).find("td")[3]).css('text-align', 'left');
        },
        "language": idioma_espanol,
        select: true
    });
    t_reporte.on('draw.dt', function () {
        var PageInfo = $('#tabla_reporte').DataTable().page.info();
        t_reporte.column(0, { page: 'current' }).nodes().each(function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        });
    });
}

$('#tabla_reporte').on('click', '.reporte-pdf', function () {
    var data = t_reporte.row($(this).parents('tr')).data();
    if (t_reporte.row(this).child.isShown()) {
        var data = t_reporte.row(this).data();
    }
    let modulo = data.reporte_modulo;
    let tipo = data.reporte_tipo;

    let nombre_reporte = "";
    if(modulo == "CLIENTES" && tipo == "LISTADO"){
        nombre_reporte = "generar_reporte_cliente_listado";
    } else if(modulo == "PROVEEDORES" && tipo == "LISTADO"){
        nombre_reporte = "generar_reporte_proveedor_listado";
    } else if(modulo == "PRODUCTOS" && tipo == "LISTADO"){
        nombre_reporte = "generar_reporte_producto_listado";
    } else if(modulo == "PRODUCTOS" && tipo == "MAS VENDIDOS"){
        nombre_reporte = "generar_reporte_producto_mas_vendidos";
    } else {
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. El reporte no se pudo generar.',
            button: 'Entendido',
        });
    }

    let ancho = screen.availWidth;
    let alto = screen.availHeight;
    window.open("../mpdf/reportes/" + nombre_reporte + ".php#zoom=100", "scrollbars=NO,width=" + ancho + ",height=" + alto);
});