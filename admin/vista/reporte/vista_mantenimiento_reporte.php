<div class="card">
    <div class="card-header d-flex align-items-center justify-content-between">
        <h3 class="display-5 mb-0 fw-bold">REPORTES</h3>
    </div>
    <hr>
    <div class="card-body">
        <div class="table text-nowrap">
            <table class="table table-striped" id="tabla_reporte">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Modulo</th>
                        <th>Tipo</th>
                        <th>Archivo</th>
                    </tr>
                </thead>
                <tbody class="table-border-bottom-0">
                </tbody>
                <tfoot>
                    <tr>
                        <th>#</th>
                        <th>Modulo</th>
                        <th>Tipo</th>
                        <th>Archivo</th>
                    </tr>
                </tfoot>
            </table>
        </div>
    </div>
</div>
<script src="../js/console_reporte.js?rev=<?php echo time(); ?>"></script>
<script>
    $(document).ready(function() {
        listar_reporte();
    });
</script>