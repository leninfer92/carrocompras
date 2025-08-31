<div class="card">
    <div class="card-header d-flex align-items-center justify-content-between">
        <h3 class="display-5 mb-0 fw-bold">PROVEEDORES</h3>
        <button type="button" class="btn btn-primary" onclick="AbrirModal()">Nuevo Registro</button>
    </div>
    <hr>
    <div class="card-body">
        <div class="table text-nowrap">
            <table class="table table-striped" id="tabla_proveedor">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Raz&#243;n Social</th>
                        <th>Persona</th>
                        <th>Contacto</th>
                        <th>N° de Contacto</th>
                        <th>Tipo de documento</th>
                        <th>N° de Documento</th>
                        <th>Estado</th>
                        <th>Acci&#243;n</th>
                    </tr>
                </thead>
                <tbody class="table-border-bottom-0">
                </tbody>
                <tfoot>
                    <tr>
                        <th>#</th>
                        <th>Raz&#243;n Social</th>
                        <th>Persona</th>
                        <th>Contacto</th>
                        <th>N° de Contacto</th>
                        <th>Tipo de documento</th>
                        <th>N° de Documento</th>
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
    <div class="modal-dialog modal-dialog-centered modal-lg" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="modalCenterTitle">Registrar proveedor</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <div class="row g-2">
                    <div class="col-md-12 col-lg-4 mb-3">
                        <label for="dobBasic" class="form-label">Nombre</label>
                        <input type="text" id="txtnombre" class="form-control" placeholder="Ingrese su nombre" onkeypress="return soloLetras(event)" />
                    </div>
                    <div class="col-md-12 col-lg-4 mb-3">
                        <label for="dobBasic" class="form-label">Apellido Paterno</label>
                        <input type="text" id="txtapepat" class="form-control" placeholder="Ingrese su apellido" onkeypress="return soloLetras(event)" />
                    </div>
                    <div class="col-md-12 col-lg-4 mb-3">
                        <label for="dobBasic" class="form-label">Apellido Materno</label>
                        <input type="text" id="txtapemat" class="form-control" placeholder="Ingrese su apellido" onkeypress="return soloLetras(event)" />
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-12 col-lg-12 mb-3">
                        <label for="dobBasic" class="form-label">Raz&#243;n Social</label>
                        <input type="text" id="txtrazonsocial" class="form-control" placeholder="Ingrese la raz&#243;n Social" onkeypress="return soloLetras(event)" />
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="dobBasic" class="form-label">Nombre de contacto</label>
                        <input type="text" id="txtnomcontacto" class="form-control" placeholder="Ingrese el nombre de contacto" onkeypress="return soloLetras(event)" />
                    </div>
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="dobBasic" class="form-label">N° de contacto</label>
                        <input type="text" id="txtnumcontacto" class="form-control" placeholder="Ingrese su contacto" onkeypress="return soloNumeros(event)" />
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="defaultSelect" class="form-label">Tipo de documento</label>
                        <select id="cbm_tdocumento" class="select-search" data-live-search="true" data-width="100%">
                            <option value="RUC">RUC</option>
                        </select>
                    </div>
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="dobBasic" class="form-label">N° de documento</label>
                        <input type="text" id="txtnro" class="form-control" placeholder="Ingrese su documento" onkeypress="return soloNumeros(event)" />
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="defaultSelect" class="form-label">G&#233;nero</label>
                        <select id="cbm_sexo" class="select-search" data-live-search="true" data-width="100%">
                            <option value="MASCULINO">MASCULINO</option>
                            <option value="FEMENINO">FEMENINO</option>
                        </select>
                    </div>
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="dobBasic" class="form-label">Tel&#233;fono</label>
                        <input type="text" id="txttelefono" class="form-control" placeholder="Ingrese su tel&#233;fono" onkeypress="return soloNumeros(event)" />
                    </div>
                </div>
                <div class="alert alert-danger" role="alert" style="display: none;" id="div_error"></div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">
                    Cerrar
                </button>
                <button type="button" class="btn btn-primary" onclick="Registrar_Proveedor()">Guardar</button>
            </div>
        </div>
    </div>
</div>

<!-- Modal Editar-->
<div class="modal fade" id="modal_editar" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-lg" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="modalCenterTitle">Editar proveedor</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <div class="row g-2">
                    <div class="col-md-12 col-lg-12 mb-3">
                        <input type="text" id="txtid_editar" hidden>
                        <label for="dobBasic" class="form-label">Raz&#243;n Social</label>
                        <input type="text" id="txtrazonsocial_editar" class="form-control" placeholder="Ingrese la raz&#243;n Social" onkeypress="return soloLetras(event)" />
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="dobBasic" class="form-label">Nombre de contacto</label>
                        <input type="text" id="txtnomcontacto_editar" class="form-control" placeholder="Ingrese el nombre de contacto" onkeypress="return soloLetras(event)" />
                    </div>
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="dobBasic" class="form-label">N° de contacto</label>
                        <input type="text" id="txtnumcontacto_editar" class="form-control" placeholder="Ingrese su contacto" onkeypress="return soloNumeros(event)" />
                    </div>
                </div>
                <div class="alert alert-danger" role="alert" style="display: none;" id="div_error_editar"></div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">
                    Cerrar
                </button>
                <button type="button" class="btn btn-primary" onclick="Editar_Proveedor()">Actualizar</button>
            </div>
        </div>
    </div>
</div>
<script src="../js/console_proveedor.js?rev=<?php echo time(); ?>"></script>
<script>
    $(document).ready(function() {
        listar_proveedor();
        $('#cbm_tdocumento').selectpicker();
        $('#cbm_sexo').selectpicker();
    });
    $('#modal_registro').on('shown.bs.modal', function() {
        $('#txtnombre').trigger('focus');
    })
</script>