<div class="card">
    <div class="card-header d-flex align-items-center justify-content-between">
        <h3 class="display-5 mb-0 fw-bold">TICKETS DE PEDIDOS</h3>
    </div>
    <hr>
    <div class="card-body">
        <div class="table text-nowrap">
            <table class="table table-striped" id="tabla_ticketpedido">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Cliente</th>
                        <th>Nro. Identificación</th>
                        <th>Celular</th>
                        <th>Metodo de entrega</th>
                        <th>Forma de Pago</th>
                        <th>Nro. Ticket</th>
                        <th>Fecha Registro</th>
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
                        <th>Cliente</th>
                        <th>Nro. Identificación</th>
                        <th>Celular</th>
                        <th>Metodo de entrega</th>
                        <th>Forma de Pago</th>
                        <th>Nro. Ticket</th>
                        <th>Fecha Registro</th>
                        <th>Total</th>
                        <th>Estado</th>
                        <th>Acci&#243;n</th>
                    </tr>
                </tfoot>
            </table>
        </div>
    </div>
</div>
<!-- Modal Detalles-->
<div class="modal fade" id="modal_detalles" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-xl" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="modalCenterTitle">Detalles del ticket</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <div class="card">
                    <hr>
                    <div class="card-body">
                        <div class="table text-nowrap">
                            <table class="table table-striped" id="tabla_detalles">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Producto</th>
                                        <th>Precio</th>
                                        <th>Cantidad</th>
                                        <th>Talla</th>
                                        <th>Subtotal</th>
                                    </tr>
                                </thead>
                                <tbody class="table-border-bottom-0">
                                </tbody>
                                <tfoot>
                                    <tr>
                                        <th>#</th>
                                        <th>Producto</th>
                                        <th>Precio</th>
                                        <th>Cantidad</th>
                                        <th>Talla</th>
                                        <th>Subtotal</th>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">
                    Cerrar
                </button>
            </div>
        </div>
    </div>
</div>
<script src="../js/console_ticketpedido.js?rev=<?php echo time(); ?>"></script>
<script>
    $(document).ready(function() {
        listar_ticketpedido();
    });
</script>