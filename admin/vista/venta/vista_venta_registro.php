<div class="card mb-4">
    <div class="card-header d-flex align-items-center justify-content-between">
        <h3 class="mb-0 fw-bold">VENTA DE PRODUCTOS</h3>
        <button type="button" class="btn btn-primary" onclick="AgregarProducto_DetalleVenta()">Agregar</button>
    </div>
    <hr>
    <div class="card-body">
        <div class="row g-2">
            <div class="col-md-12 col-lg-6 mb-3">
                <label for="defaultSelect" class="form-label">Cliente</label>
                <select id="cbm_cliente" class="select-search" data-live-search="true" data-width="100%">
                </select>
            </div>
            <div class="col-md-12 col-lg-6 mb-3">
                <label for="dobBasic" class="form-label">Impuesto / IVA 15%</label>
                <input type="text" id="txtimpuesto" value="15" class="form-control" placeholder="Ingrese el impuesto" onkeypress="return soloDecimales(event)" disabled />
            </div>
        </div>
        <div class="row g-2">
            <div class="col-md-12 col-lg-6 mb-3">
                <label for="defaultSelect" class="form-label">Tipo de comprobante</label>
                <select id="cbm_tcomprobante" class="select-search" data-live-search="true" data-width="100%">
                    <option value="FACTURA">FACTURA</option>
                    <option value="NOTA DE VENTA">NOTA DE VENTA</option>
                </select>
            </div>
            <div class="col-md-12 col-lg-3 mb-3">
                <label for="dobBasic" class="form-label">Serie del comprobante</label>
                <input type="text" id="txtsercomprobante" class="form-control" placeholder="Ingrese su serie del comprobante" onkeypress="return soloLetras(event)" disabled />
            </div>
            <div class="col-md-12 col-lg-3 mb-3">
                <label for="dobBasic" class="form-label">N° del comprobante</label>
                <input type="text" id="txtnrocomprobante" class="form-control" placeholder="Ingrese su numero del comprobante" disabled />
            </div>
        </div>
        <div class="row g-2">
            <div class="col-md-12 col-lg-6 mb-3">
                <label for="defaultSelect" class="form-label">Producto</label>
                <select id="cbm_producto" class="select-search" data-live-search="true" data-width="100%">
                </select>
            </div>
            <div class="col-md-12 col-lg-2 mb-3">
                <label for="dobBasic" class="form-label">Stock Actual</label>
                <input type="text" id="txtstockactual" class="form-control" placeholder="Ingrese el stockactual" onkeypress="return soloDecimales(event)" disabled/>
            </div>
            <div class="col-md-12 col-lg-2 mb-3">
                <label for="dobBasic" class="form-label">Precio</label>
                <input type="text" id="txtprecio" class="form-control" placeholder="Ingrese el precio" onkeypress="return soloDecimales(event)" disabled/>
            </div>
            <div class="col-md-12 col-lg-2 mb-3">
                <label for="dobBasic" class="form-label">Cantidad</label>
                <input type="text" id="txtcantidad" class="form-control" placeholder="Ingrese la cantidad" onkeypress="return soloNumeros(event)" />
            </div>
        </div>
        <div class="row">
            <div class="col mb-3 text-end">
                <button type="button" class="btn btn-primary" hidden>Agregar</button>
            </div>
        </div>
    </div>
</div>

<div class="card">
    <div class="card-header d-flex align-items-center justify-content-between">
        <h3 class="mb-0 fw-bold">DETALLE DE VENTA</h3>
        <button type="button" id="btnNuevoRegistro" class="btn btn-primary" onclick="Registrar_Venta()">Registrar venta</button>
    </div>
    <div class="card-body">
        <div class="table-responsive text-nowrap">
            <table class="table table-striped" id="tabla_detalleventa">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Producto</th>
                        <th>Cantidad</th>
                        <th>Precio</th>
                        <th>Subtotal</th>
                        <th>Acci&#243;n</th>
                    </tr>
                </thead>
                <tbody class="table-border-bottom-0" id="tablabody_detalleventa">
                </tbody>
                <tfoot style="border: transparent; background-color: transparent;">
                    <!-- Filas del pie de la tabla -->
                    <tr style="border-top: 1px solid #dcdce4; background-color: transparent;">
                        <th colspan="4" class="text-end">Subtotal:</th>
                        <!-- Agrega las etiquetas <td> para los datos calculados más adelante -->
                        <td id="lbl_subtotal" class="text-start"></td>
                        <td></td>
                    </tr>
                    <tr>
                        <th colspan="4" class="text-end">Impuesto / IVA 15%:</th>
                        <!-- Agrega las etiquetas <td> para los datos calculados más adelante -->
                        <td id="lbl_impuesto" class="text-start"></td>
                        <td></td>
                    </tr>
                    <tr>
                        <th colspan="4" class="text-end">Total:</th>
                        <!-- Agrega las etiquetas <td> para los datos calculados más adelante -->
                        <td id="lbl_total" class="text-start"></td>
                        <td></td>
                    </tr>
                </tfoot>
            </table>
        </div>
    </div class="card-body">
</div>

<script src="../js/console_venta.js?rev=<?php echo time(); ?>"></script>
<script>
    $(document).ready(function() {
        ListarClienteCombo();
        ListarProductoCombo();
        ActualizarEstadoBotonNuevoRegistro();
        $('#cbm_cliente').selectpicker();
        $('#cbm_producto').selectpicker();
        $('#cbm_tcomprobante').selectpicker();
        //ActualizarEstadoBotonNuevoRegistro();

        $('#cbm_producto').on('change', function(e) {
            let id = $(this).val();
            document.getElementById('txtstockactual').value = arreglo_stock[id];
            document.getElementById('txtprecio').value = arreglo_precio[id];
        });

        $('#cbm_tcomprobante').change(function() {
            // Obtén el valor seleccionado del tipo de comprobante
            let tipoComprobante = $(this).val();

            // Actualiza el campo Serie del comprobante
            let serieComprobante = tipoComprobante.substring(0, 3); // Toma las primeras 3 letras
            $('#txtsercomprobante').val(serieComprobante);

            // Genera el N° del comprobante usando la lógica especificada
            let fechaActual = new Date();
            let anio = fechaActual.getFullYear();
            let mes = (fechaActual.getMonth() + 1).toString().padStart(2, '0'); // Agrega un 0 al mes si es necesario
            let dia = fechaActual.getDate().toString().padStart(2, '0'); // Agrega un 0 al día si es necesario
            let segundos = fechaActual.getSeconds().toString().padStart(2, '0');
            let milisegundos = fechaActual.getMilliseconds().toString().padStart(3, '0');

            let numeroComprobante = anio + mes + dia + '-' + segundos + '-' + milisegundos;
            $('#txtnrocomprobante').val(numeroComprobante);
        });
        $('#cbm_tcomprobante').change();
    })
</script>