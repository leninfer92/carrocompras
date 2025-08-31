<div class="col-lg-12 col-md-12 col-12 mb-4">
    <div class="card">
        <div class="card-body">
            <div class="row g-2 align-items-end">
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
                    <button type="button" class="btn btn-primary w-100" onclick="TraerDatos();">Buscar</button>
                </div>
            </div>
        </div>
    </div>
</div>

<div class="row" id="div_widgets">
</div>

<div class="row">
    <div class="col-lg-6 col-md-12 col-12 mb-4">
        <div class="card">
            <div class="text-center">
                <h2 class="card-header m-0 me-2">Productos mas vendidos</h2>
            </div>
            <div class="card-body">
                <div id="chartventas"></div>
            </div>
        </div>
    </div>
    <div class="col-lg-6 col-md-12 col-12 mb-4">
        <div class="card">
            <div class="text-center">
                <h2 class="card-header m-0 me-2">Productos mas ingresados</h2>
            </div>
            <div class="card-body">
                <div id="chartingresos"></div>
            </div>
        </div>
    </div>
</div>

<script src="../js/console_dashboard.js?rev=<?php echo time(); ?>"></script>
<script>
    $(document).ready(function() {
        var today = luxon.DateTime.local().setZone('America/Guayaquil');
        var startOfYear = luxon.DateTime.local().setZone('America/Guayaquil').startOf('year');
        
        $('#txt_fechainicio').val(startOfYear.toISODate());
        $('#txt_fechafin').val(today.toISODate());
        
        TraerWidgets();
        TraerGraficoVentas();
        TraerGraficoIngresos();
    });
</script>