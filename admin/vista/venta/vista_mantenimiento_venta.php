<div class="card">
    <div class="card-header d-flex align-items-center justify-content-between">
        <div class="row g-2">
            <div class="col-md-12 col-lg-5 mb-3">
                <label for="nameWithTitle" class="form-label">Fecha de inicio</label>
                <input class="form-control" type="date" id="txt_fechainicio">
            </div>
            <div class="col-md-12 col-lg-5 mb-3">
                <label for="nameWithTitle" class="form-label">Fecha de fin</label>
                <input class="form-control" type="date" id="txt_fechafin">
            </div>
            <div class="col-md-12 col-lg-2 mb-3">
                <label for="nameWithTitle" class="form-label">&nbsp;</label>
                <button type="button" class="btn btn-primary" onclick="listar_venta();">Buscar</button>
            </div>
        </div>
        <div class="row g-2">
            <div class="col-md-12 col-lg-12 mb-3">
                <label for="nameWithTitle" class="form-label">&nbsp;</label>
                <button type="button" class="btn btn-primary text-end" onclick="cargar_contenido('contenido_principal','venta/vista_venta_registro.php');">Nuevo Registro</button>
            </div>
        </div>
    </div>
    <div class="card-body">
        <div class="table text-nowrap">
            <table class="table table-striped" id="tabla_venta">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Usuario</th>
                        <th>Cliente</th>
                        <th>Tipo comprobante</th>
                        <th>N° comprobante</th>
                        <th>Fecha</th>
                        <th>Impuesto</th>
                        <th>Total</th>
                        <th>Estado</th>
                        <th>Acci&#243;n</th>
                    </tr>
                </thead>
                <tbody class="table-border-bottom-0">
                </tbody>
                <tfoot>
                    <tr>
                        <th>#</th>
                        <th>Usuario</th>
                        <th>Cliente</th>
                        <th>Tipo comprobante</th>
                        <th>N° comprobante</th>
                        <th>Fecha</th>
                        <th>Impuesto</th>
                        <th>Total</th>
                        <th>Estado</th>
                        <th>Acci&#243;n</th>
                    </tr>
                </tfoot>
            </table>
        </div>
    </div>
</div>

<script src="../js/console_venta.js?rev=<?php echo time(); ?>"></script>
<script>
    $(document).ready(function() {
        var today = luxon.DateTime.local().setZone('America/Guayaquil');
        var startOfYear = luxon.DateTime.local().setZone('America/Guayaquil').startOf('year');
        
        $('#txt_fechainicio').val(startOfYear.toISODate());
        $('#txt_fechafin').val(today.toISODate());
        listar_venta();
    });
    $('#modal_registro').on('shown.bs.modal', function() {
        $('#txt_categoria').trigger('focus');
    })
</script>