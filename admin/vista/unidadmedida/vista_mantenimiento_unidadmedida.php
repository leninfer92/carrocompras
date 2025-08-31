<div class="card">
    <div class="card-header d-flex align-items-center justify-content-between">
        <h3 class="display-5 mb-0 fw-bold">UNIDAD DE MEDIDA</h3>
        <button type="button" class="btn btn-primary" onclick="AbrirModal()">Nuevo Registro</button>
    </div>
    <hr>
    <div class="card-body">
        <div class="table text-nowrap">
            <table class="table table-striped" id="tabla_unidadmedida">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Unidad De Medida</th>
                        <th>Abreviatura</th>
                        <th>Fecha Registro</th>
                        <th>Estado</th>
                        <th>Acci&#243;n</th>
                    </tr>
                </thead>
                <tbody class="table-border-bottom-0">
                </tbody>
                <tfoot>
                    <tr>
                        <th>#</th>
                        <th>Unidad De Medida</th>
                        <th>Abreviatura</th>
                        <th>Fecha Registro</th>
                        <th>Estado</th>
                        <th>Acci&#243;n</th>
                    </tr>
                </tfoot>
            </table>
        </div>
    </div>
</div>

<!-- Modal Registro-->
<div class="modal fade" id="modal_registro" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="modalCenterTitle">Registrar unidad de medida</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <div class="row g-2">
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="nameWithTitle" class="form-label">Unidad de medida</label>
                        <input type="text" id="txt_unidadmedida" class="form-control" placeholder="Ingrese la unidad de medida" autofocus onkeypress="return soloLetras(event)" />
                    </div>
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="nameWithTitle" class="form-label">Abreviatura</label>
                        <input type="text" id="txt_unidadmedida_abreviatura" class="form-control" placeholder="Ingrese la abreviatura" onkeypress="return soloLetras(event)" />
                    </div>
                </div>
                <div class="alert alert-danger" role="alert" style="display: none;" id="div_error"></div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">
                    Cerrar
                </button>
                <button type="button" class="btn btn-primary" onclick="Registrar_UnidadMedida()">Guardar</button>
            </div>
        </div>
    </div>
</div>

<!-- Modal Editar-->
<div class="modal fade" id="modal_editar" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="modalCenterTitle">Editar unidad de medida</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <div class="row g-2">
                    <div class="col-md-12 col-lg-6 mb-3">
                        <input type="text" name="txtidunidadmedida" id="txtidunidadmedida" hidden>
                        <label for="nameWithTitle" class="form-label">Unidad de medida</label>
                        <input type="text" id="txt_unidadmedida_editar" class="form-control" placeholder="Ingrese la unidad de medida" autofocus onkeypress="return soloLetras(event)" />
                    </div>
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="nameWithTitle" class="form-label">Abreviatura</label>
                        <input type="text" id="txt_unidadmedida_abreviatura_editar" class="form-control" placeholder="Ingrese la abreviatura" onkeypress="return soloLetras(event)" />
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12 col-lg-12 mb-3">
                        <label for="defaultSelect" class="form-label">Estado</label>
                        <select id="cbm_estatus" class="select-search" data-live-search="true" data-width="100%">
                            <option value="ACTIVO">ACTIVO</option>
                            <option value="INACTIVO">INACTIVO</option>
                        </select>
                    </div>
                </div>
                <div class="alert alert-danger" role="alert" style="display: none;" id="div_error_editar"></div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">
                    Cerrar
                </button>
                <button type="button" class="btn btn-primary" onclick="Editar_UnidadMedida()">Actualizar</button>
            </div>
        </div>
    </div>
</div>

<script src="../js/console_unidadmedida.js?rev=<?php echo time(); ?>"></script>
<script>
    $(document).ready(function() {
        listar_unidadmedida();
        $('#cbm_estatus').selectpicker();
    });
    $('#modal_registro').on('shown.bs.modal', function() {
        $('#txt_unidadmedida').trigger('focus');
    })
</script>