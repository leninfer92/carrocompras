<div class="card">
    <div class="card-header d-flex align-items-center justify-content-between">
        <h3 class="display-5 mb-0 fw-bold">USUARIOS</h3>
        <button type="button" class="btn btn-primary" onclick="AbrirModal()">Nuevo Registro</button>
    </div>
    <hr>
    <div class="card-body">
        <div class="table text-nowrap">
            <table class="table table-striped" id="tabla_usuario">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Usuario</th>
                        <th>Persona</th>
                        <th>Rol</th>
                        <th>Correo</th>
                        <th>Imagen</th>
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
                        <th>Persona</th>
                        <th>Rol</th>
                        <th>Correo</th>
                        <th>Imagen</th>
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
                <h5 class="modal-title" id="modalCenterTitle">Registrar usuario</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <div class="row g-2">
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="nameWithTitle" class="form-label">Usuario</label>
                        <input type="text" id="txt_usuario" class="form-control" placeholder="Ingrese el usuario" autofocus />
                    </div>
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="nameWithTitle" class="form-label">Contrase&#241;a</label>
                        <input type="password" id="txt_password" class="form-control" placeholder="············" />
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-12 col-lg-12 mb-3">
                        <label for="nameWithTitle" class="form-label">Correo</label>
                        <input type="email" id="txt_email" class="form-control" placeholder="Ingrese su correo" />
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="defaultSelect" class="form-label">Persona</label>
                        <select id="cbm_persona" class="select-search" data-live-search="true" data-width="100%">
                        </select>
                    </div>
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="defaultSelect" class="form-label">Rol</label>
                        <select id="cbm_rol" class="select-search" data-live-search="true" data-width="100%">
                        </select>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12 col-lg-12 mb-3">
                        <label for="defaultSelect" class="form-label">Avatar</label>
                        <label for="imagen" id="drop-area" class="drop-area">
                            <input type="file" id="imagen" accept="image/*" hidden>
                            <div id="img-view" class="img-view">
                                <span>Suba cualquier imagen desde el escritorio</span>
                            </div>
                        </label>
                    </div>
                </div>
                <div class="alert alert-danger" role="alert" style="display: none;" id="div_error"></div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">
                    Cerrar
                </button>
                <button type="button" class="btn btn-primary" onclick="Registrar_Usuario()">Guardar</button>
            </div>
        </div>
    </div>
</div>

<!-- Modal Editar-->
<div class="modal fade" id="modal_editar" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-lg" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="modalCenterTitle">Editar usuario</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <div class="row g-2">
                    <div class="col-md-12 col-lg-6 mb-3">
                        <input type="text" id="txt_usuario_id" hidden>
                        <label for="nameWithTitle" class="form-label">Usuario</label>
                        <input type="text" id="txt_usuario_editar" class="form-control" placeholder="Ingrese el usuario" disabled />
                    </div>
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="defaultSelect" class="form-label">Estado</label>
                        <select id="cbm_estatus_editar" class="select-search" data-live-search="true" data-width="100%">
                            <option value="ACTIVO">ACTIVO</option>
                            <option value="INACTIVO">INACTIVO</option>
                        </select>
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-12 col-lg-12 mb-3">
                        <label for="nameWithTitle" class="form-label">Correo</label>
                        <input type="email" id="txt_email_editar" class="form-control" placeholder="Ingrese su correo" />
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="defaultSelect" class="form-label">Persona</label>
                        <select id="cbm_persona_editar" class="select-search" data-live-search="true" data-width="100%">
                        </select>
                    </div>
                    <div class="col-md-12 col-lg-6 mb-3">
                        <label for="defaultSelect" class="form-label">Rol</label>
                        <select id="cbm_rol_editar" class="select-search" data-live-search="true" data-width="100%">
                        </select>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12 col-lg-12 mb-3">
                        <label for="defaultSelect" class="form-label">Avatar</label>
                        <label id="drop-area" class="drop-area">
                            <input type="file" id="imagen_editar" accept="image/*" hidden>
                            <div for="imagen_editar" id="img-view-editar" class="img-view">
                                <span>Suba cualquier imagen desde el escritorio</span>
                            </div>
                            <button id="btn_actualizar" class="btn btn-outline-primary" onclick="Editar_Foto()" style="display: none;">Actualizar</button>
                        </label>
                    </div>
                </div>
                <div class="alert alert-danger" role="alert" style="display: none;" id="div_error_editar"></div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">
                    Cerrar
                </button>
                <button type="button" class="btn btn-primary" onclick="Editar_Usuario()">Actualizar</button>
            </div>
        </div>
    </div>
</div>

<!-- Modal para mostrar la imagen -->
<div class="modal fade" id="imagenModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
            <div class="modal-body text-center">
                <img style="border-radius:10px;" class="img-fluid" id="imagenModalSrc" alt="Imagen en modal" width="500px">
            </div>
        </div>
    </div>
</div>


<script src="../js/console_usuario.js?rev=<?php echo time(); ?>"></script>
<script>
    $(document).ready(function() {
        listar_usuario();
        ListarPersonaCombo();
        ListarRolCombo();
        Validar_Imagen();
        Validar_Imagen_Editar();
        Visualizar_Imagen();
        Visualizar_Imagen_Editar();
        OcultarBotonEditarFoto();
        $('#cbm_persona').selectpicker();
        $('#cbm_rol').selectpicker();
        $('#cbm_estatus_editar').selectpicker();
        $('#cbm_persona_editar').selectpicker();
        $('#cbm_rol_editar').selectpicker();
    });

    $('#modal_registro').on('shown.bs.modal', function() {
        $('#txt_usuario').trigger('focus');
    });
</script>