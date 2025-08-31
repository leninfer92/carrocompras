<div class="card">
    <div class="card-header d-flex align-items-center justify-content-between">
        <h3 class="display-5 mb-0 fw-bold">PRODUCTOS</h3>
        <button type="button" class="btn btn-primary" onclick="AbrirModal()">Nuevo Registro</button>
    </div>
    <hr>
    <div class="card-body">
        <div class="table text-nowrap">
            <table class="table table-striped" id="tabla_producto">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Producto</th>
                        <th>Presentaci&#243;n</th>
                        <th>Categor&#237;a</th>
                        <!--<th>U Medida</th>-->
                        <th>Stock</th>
                        <th>Precio</th>
                        <th>Foto</th>
                        <th>Estado</th>
                        <th>Acci&#243;n</th>
                    </tr>
                </thead>
                <tbody class="table-border-bottom-0">
                </tbody>
                <tfoot>
                    <tr>
                        <th>#</th>
                        <th>Producto</th>
                        <th>Presentaci&#243;n</th>
                        <th>Categor&#237;a</th>
                        <!--<th>U Medida</th>-->
                        <th>Stock</th>
                        <th>Precio</th>
                        <th>Foto</th>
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
                <h5 class="modal-title" id="modalCenterTitle">Registrar producto</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <div class="row g-2">
                    <div class="col-md-12 col-lg-7 mb-3">
                        <label for="nameWithTitle" class="form-label">Producto</label>
                        <input type="text" id="txt_producto" class="form-control" placeholder="Ingrese el producto" style="text-transform: uppercase;" autofocus />
                    </div>
                    <div class="col-md-12 col-lg-3 mb-3">
                        <label for="nameWithTitle" class="form-label">Presentaci&#243;n</label>
                        <input type="text" id="txt_presentacion" class="form-control" placeholder="Ingrese la presentaci&#243;n" style="text-transform: uppercase;" onkeypress="return soloLetras(event)" />
                    </div>
                    <div class="col-md-12 col-lg-2 mb-3">
                        <label for="nameWithTitle" class="form-label">Precio de venta</label>
                        <input type="text" id="txt_precioventa" class="form-control" placeholder="Ingrese el precio de venta" onkeypress="return soloDecimales(event)" />
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-12 col-lg-12 mb-3">
                        <label for="nameWithTitle" class="form-label">Descripción</label>
                        <textarea id="txt_descripcion" class="form-control" placeholder="Ingrese la descripción del producto"></textarea>
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-12 col-lg-7 mb-3">
                        <label for="defaultSelect" class="form-label">Categor&#237;a</label>
                        <select id="cbm_categoria" class="select-search" data-live-search="true" data-width="100%">
                        </select>
                    </div>
                    <div class="col-md-12 col-lg-5 mb-3">
                        <label for="defaultSelect" class="form-label">Unidad de medida</label>
                        <select id="cbm_unidadmedida" class="select-search" data-live-search="true" data-width="100%">
                        </select>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12 col-lg-12 mb-3">
                        <label for="defaultSelect" class="form-label">Foto del producto</label>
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
                <button type="button" class="btn btn-primary" onclick="Registrar_Producto()">Guardar</button>
            </div>
        </div>
    </div>
</div>

<!-- Modal Editar-->
<div class="modal fade" id="modal_editar" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-lg" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="modalCenterTitle">Editar producto</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <div class="row g-2">
                    <div class="col-md-12 col-lg-8 mb-3">
                        <input type="text" id="txt_producto_id" hidden>
                        <label for="nameWithTitle" class="form-label">Producto</label>
                        <input type="text" id="txt_producto_editar" class="form-control" placeholder="Ingrese el producto" style="text-transform: uppercase;" autofocus />
                    </div>
                    <div class="col-md-12 col-lg-2 mb-3">
                        <label for="nameWithTitle" class="form-label">Presentaci&#243;n</label>
                        <input type="text" id="txt_presentacion_editar" class="form-control" placeholder="Ingrese la presentaci&#243;n" style="text-transform: uppercase;" onkeypress="return soloLetras(event)" />
                    </div>
                    <div class="col-md-12 col-lg-2 mb-3">
                        <label for="nameWithTitle" class="form-label">Precio de venta</label>
                        <input type="text" id="txt_precioventa_editar" class="form-control" placeholder="Ingrese el precio de venta" onkeypress="return soloDecimales(event)" />
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-12 col-lg-12 mb-3">
                        <label for="nameWithTitle" class="form-label">Descripción</label>
                        <textarea id="txt_descripcion_editar" class="form-control" placeholder="Ingrese la descripción del producto"></textarea>
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-12 col-lg-4 mb-3">
                        <label for="defaultSelect" class="form-label">Categor&#237;a</label>
                        <select id="cbm_categoria_editar" class="select-search" data-live-search="true" data-width="100%">
                        </select>
                    </div>
                    <div class="col-md-12 col-lg-4 mb-3">
                        <label for="defaultSelect" class="form-label">Unidad de medida</label>
                        <select id="cbm_unidadmedida_editar" class="select-search" data-live-search="true" data-width="100%">
                        </select>
                    </div>
                    <div class="col-md-12 col-lg-4 mb-3">
                        <label for="defaultSelect" class="form-label">Estado</label>
                        <select id="cbm_estatus_editar" class="select-search" data-live-search="true" data-width="100%">
                            <option value="ACTIVO">ACTIVO</option>
                            <option value="INACTIVO">INACTIVO</option>
                        </select>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12 col-lg-12 mb-3">
                        <label for="defaultSelect" class="form-label">Foto del producto</label>
                        <label for="imagen_editar" id="drop-area" class="drop-area">
                            <input type="file" id="imagen_editar" accept="image/*" hidden>
                            <div id="img-view-editar" class="img-view">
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
                <button type="button" class="btn btn-primary" onclick="Editar_Producto()">Actualizar</button>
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


<script src="../js/console_producto.js?rev=<?php echo time(); ?>"></script>
<script>
    $(document).ready(function() {
        listar_producto();
        ListarCategoriaCombo();
        ListarUnidadMedidaCombo();
        Validar_Imagen();
        Validar_Imagen_Editar();
        Visualizar_Imagen();
        Visualizar_Imagen_Editar();
        OcultarBotonEditarFoto();
        $('#cbm_categoria').selectpicker();
        $('#cbm_unidadmedida').selectpicker();
        $('#cbm_categoria_editar').selectpicker();
        $('#cbm_unidadmedida_editar').selectpicker();
        $('#cbm_estatus_editar').selectpicker();
        $('#modal_registro').on('shown.bs.modal', function() {
            $('#txt_producto').trigger('focus');
        });
    });
</script>