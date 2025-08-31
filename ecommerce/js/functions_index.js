$(document).ready(function () {
    obtenerProductosNuevos();
    obtenerProductosCatalogo();
});

function obtenerProductosNuevos() {
    fetch('../admin/rest_apis/api_listar_productos.php')
        .then(response => response.json())
        .then(data => {
            const ruta = "../admin/vista/plantilla/assets/img/productos/";
            const contenedor = document.getElementById('productos_nuevos');
            
            // Crear el contenedor wrapper para los botones y el scroll
            contenedor.innerHTML = `
                <button class="scroll-btn scroll-left" onclick="scrollProductos('left')" style="display: none;">
                    <i class="zmdi zmdi-chevron-left"></i>
                </button>
                <div class="productos-scroll-container">
                </div>
                <button class="scroll-btn scroll-right" onclick="scrollProductos('right')">
                    <i class="zmdi zmdi-chevron-right"></i>
                </button>
            `;

            const scrollContainer = contenedor.querySelector('.productos-scroll-container');
            
            // Estilos para el contenedor principal
            contenedor.style.position = 'relative';
            contenedor.style.display = 'flex';
            contenedor.style.alignItems = 'center';
            contenedor.style.padding = '20px 0';
            contenedor.style.width = '100%';

            // Estilos para el contenedor de scroll
            scrollContainer.style.display = 'flex';
            scrollContainer.style.flexWrap = 'nowrap';
            scrollContainer.style.overflowX = 'auto';
            scrollContainer.style.scrollBehavior = 'smooth';
            scrollContainer.style.width = '100%';
            scrollContainer.style.gap = '20px';
            scrollContainer.style.padding = '10px 0';
            
            // Agregar estilos para los botones y scrollbar
            const style = document.createElement('style');
            style.textContent = `
                .scroll-btn {
                    position: absolute;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: rgba(0, 0, 0, 0.5);
                    border: none;
                    color: white;
                    font-size: 24px;
                    cursor: pointer;
                    z-index: 10;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .scroll-btn:hover {
                    background: rgba(0, 0, 0, 0.8);
                }
                .scroll-left {
                    left: 0;
                }
                .scroll-right {
                    right: 0;
                }
                .productos-scroll-container::-webkit-scrollbar {
                    height: 8px;
                }
                .productos-scroll-container::-webkit-scrollbar-track {
                    background: #f1f1f1;
                    border-radius: 4px;
                }
                .productos-scroll-container::-webkit-scrollbar-thumb {
                    background: #717fe0;
                    border-radius: 4px;
                }
                .productos-scroll-container::-webkit-scrollbar-thumb:hover {
                    background: #494db9;
                }
            `;
            document.head.appendChild(style);

            // Iterar sobre los productos en data.data
            data.data.productos_nuevos.forEach(producto => {
                const productoHTML = `
                    <div class="isotope-item women" style="flex: 0 0 auto; width: 280px;">
                        <div class="block2 p-3" style="background-color: #f1f1f1; border-radius: 10px; height: 400px; display: flex; flex-direction: column;">
                            <div class="block2-pic hov-img0" style="height: 300px; overflow: hidden;">
                                <img src="${ruta}${producto.producto_foto || 'no-image.jpg'}" alt="IMG-PRODUCT" style="border-radius: 10px; width: 100%; height: 100%; object-fit: cover;">
                                <button class="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04" 
                                    onclick='abrirModalDetalles(${JSON.stringify(producto)})'>
                                    Detalles
                                </button>
                            </div>
                            <div class="block2-txt flex-w flex-t p-t-14" style="flex-grow: 1;">
                                <div class="block2-txt-child1 flex-col-l">
                                    <a href="javascript:void(0)" class="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">
                                        ${producto.producto_nombre}
                                    </a>
                                    <span class="stext-105 cl3">
                                        $${producto.producto_precioventa}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                scrollContainer.innerHTML += productoHTML;
            });

            // Agregar event listener para mostrar/ocultar botones según el scroll
            scrollContainer.addEventListener('scroll', function() {
                const scrollLeft = this.scrollLeft;
                const maxScroll = this.scrollWidth - this.clientWidth;
                
                const leftBtn = contenedor.querySelector('.scroll-left');
                const rightBtn = contenedor.querySelector('.scroll-right');
                
                leftBtn.style.display = scrollLeft > 0 ? 'flex' : 'none';
                rightBtn.style.display = scrollLeft < maxScroll ? 'flex' : 'none';
            });
        })
        .catch(error => console.error('Error:', error));
}

function obtenerProductosCatalogo() {
    fetch('../admin/rest_apis/api_listar_productos.php')
        .then(response => response.json())
        .then(data => {
            const ruta = "../admin/vista/plantilla/assets/img/productos/";
            const contenedor = document.getElementById('catalogo_productos');

            // Iterar sobre los productos en data.data
            data.data.productos_random.forEach(producto => {
                const productoHTML = `
                    <div class="col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item women">
                        <div class="block2 p-3" style="background-color: #f1f1f1; border-radius: 10px; height: 400px; display: flex; flex-direction: column;">
                            <div class="block2-pic hov-img0" style="height: 300px; overflow: hidden;">
                                <img src="${ruta}${producto.producto_foto || 'no-image.jpg'}" alt="IMG-PRODUCT" style="border-radius: 10px; width: 100%; height: 100%; object-fit: cover;">
                                <button class="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04" 
                                    onclick='abrirModalDetalles(${JSON.stringify(producto)})'>
                                    Detalles
                                </button>
                            </div>
                            <div class="block2-txt flex-w flex-t p-t-14" style="flex-grow: 1;">
                                <div class="block2-txt-child1 flex-col-l">
                                    <a href="javascript:void(0)" class="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">
                                        ${producto.producto_nombre}
                                    </a>
                                    <span class="stext-105 cl3">
                                        $${producto.producto_precioventa}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                contenedor.innerHTML += productoHTML;
            });
        })
        .catch(error => console.error('Error:', error));
}

function abrirModalDetalles(producto) {
    crearModalDetalleProducto(producto);
}

function crearModalDetalleProducto(producto) {
    // Remover modal existente si hay uno
    const modalExistente = document.getElementById('modal_detalle_producto');
    if (modalExistente) {
        modalExistente.remove();
    }
    // Prevenir scroll del fondo
    document.body.style.overflow = 'hidden';
    const ruta = "../admin/vista/plantilla/assets/img/productos/";
    const modalHTML = `
        <div class="wrap-modal1 p-t-60 p-b-20" id="modal_detalle_producto" style="border-radius: 15px;">
            <div class="overlay-modal1" id="modal_overlay"></div>
            <div class="container">
                <div class="bg0 p-t-60 p-b-30 p-lr-15-lg how-pos3-parent" style="border-radius: 15px;">
                    <button type="button" class="how-pos3 hov3 trans-04" id="btn_cerrar_modal" onclick="cerrarModal()">
                        <img src="images/icons/icon-close.png" alt="CLOSE">
                    </button>
                    <div class="row">
                        <div class="col-md-6 col-lg-7 p-b-30">
                            <div class="p-l-25 p-r-30 p-lr-0-lg">
                                <div class="wrap-slick3 flex-sb flex-w">
                                    <div class="wrap-slick3-dots"></div>
                                    <div class="wrap-slick3-arrows flex-sb-m flex-w"></div>
                                    <div class="slick3 gallery-lb">
                                        <div class="item-slick3">
                                            <div class="wrap-pic-w pos-relative">
                                                <img src="${ruta}${producto.producto_foto || 'no-image.jpg'}" alt="IMG-PRODUCT" style="border-radius: 15px;">
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6 col-lg-5 p-b-30">
                            <div class="p-r-50 p-t-5 p-lr-0-lg">
                                <h4 class="mtext-105 cl2 p-b-14">${producto.producto_nombre}</h4>
                                <span class="mtext-106 cl2">$${(producto.producto_precioventa * 1.15).toFixed(2)}</span>
                                <div class="p-t-15">
                                    <span class="fs-18 cl2">Categoría: </span>
                                    <span>${producto.categoria_nombre}</span>
                                </div>
                                <div class="p-t-15">
                                    <span class="fs-18 cl2">Presentación: </span>
                                    <span>${producto.producto_presentacion}</span>
                                </div>
                                <div class="p-t-15">
                                    <p class="stext-102 cl3">${producto.producto_descripcion}</p>
                                </div>
                                <div class="p-t-33">
                                    <!-- Selector de Talla -->
                                    <div class="flex-w flex-r-m p-b-10">
                                        <div class="size-203 flex-c-m respon6">
                                            Talla
                                        </div>
                                        <div class="size-204 respon6-next">
                                            <div class="rs1-select2 bor8 bg0">
                                                <select class="js-select2" name="talla">
                                                    <option>Seleccionar talla</option>
                                                    <option>Talla XS</option>
                                                    <option>Talla S</option>
                                                    <option>Talla M</option>
                                                    <option>Talla L</option>
                                                    <option>Talla XL</option>
                                                    <option>Talla XXL</option>
                                                </select>
                                                <div class="dropDownSelect2"></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flex-w flex-r-m p-b-10">
                                        <div class="size-204 flex-w flex-m respon6-next">
                                            <div class="wrap-num-product flex-w m-r-20 m-tb-10">
                                                <div class="btn-num-product-down cl8 hov-btn3 trans-04 flex-c-m" onclick="decrementarCantidad()">
                                                    <i class="fs-16 zmdi zmdi-minus"></i>
                                                </div>
                                                <input class="mtext-104 cl3 txt-center num-product" type="number"
                                                    name="num-product" value="1" min="1" max="${producto.producto_stock}" id="cantidad_producto" ${producto.producto_stock == 0 ? 'disabled' : ''}>
                                                <div class="btn-num-product-up cl8 hov-btn3 trans-04 flex-c-m" onclick="incrementarCantidad(${producto.producto_stock})">
                                                    <i class="fs-16 zmdi zmdi-plus"></i>
                                                </div>
                                            </div>
                                            <button class="flex-c-m stext-101 cl0 size-101 ${producto.producto_stock == 0 ? 'bg3' : 'bg1'} bor1 hov-btn1 p-lr-15 trans-04" 
                                                id="btn_agregar_carrito" ${producto.producto_stock == 0 ? 'disabled' : ''}>
                                                ${producto.producto_stock == 0 ? 'Sin stock' : 'Agregar al carrito'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-12 d-flex justify-content-center p-t-20">
                            <button class="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn1 p-lr-15 trans-04" onclick="cerrarModal()">
                                Cerrar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    // Crear y agregar el modal
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalHTML;
    document.body.appendChild(modalContainer.firstElementChild);
    // Inicializar el select2
    $(document).ready(function () {
        $('.js-select2').select2({
            dropdownParent: $('#modal_detalle_producto')
        });
    });
    // Mostrar el modal con un pequeño retraso para permitir la animación
    setTimeout(() => {
        document.getElementById('modal_detalle_producto').classList.add('show-modal1');
    }, 10);

    // Agregar después de crear el modal
    const btnAgregarCarrito = document.getElementById('btn_agregar_carrito');
    if (btnAgregarCarrito) {
        btnAgregarCarrito.addEventListener('click', () => {
            const cantidad = parseInt(document.getElementById('cantidad_producto').value);
            const talla = document.querySelector('select[name="talla"]').value;

            if (talla === 'Seleccionar talla') {
                swal('Error', 'Por favor seleccione una talla', 'error');
                return;
            }

            agregarAlCarrito(producto, cantidad, talla);
            swal(producto.producto_nombre, "¡Agregado al carrito!", "success");
            cerrarModal();

            // Mostrar el panel del carrito
            $('.js-panel-cart').addClass('show-header-cart');
        });
    }
}

function cerrarModal() {
    const modal = document.getElementById('modal_detalle_producto');
    if (modal) {
        modal.classList.remove('show-modal1');
        // Restaurar scroll del fondo
        document.body.style.overflow = 'auto';
    }
}

function scrollProductos(direction) {
    const container = document.querySelector('.productos-scroll-container');
    const scrollAmount = 600; // Ajusta este valor según necesites
    
    if (direction === 'left') {
        container.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    } else {
        container.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    }
}

function incrementarCantidad(stock) {
    const inputCantidad = document.getElementById('cantidad_producto');
    let valorActual = parseInt(inputCantidad.value);
    if (valorActual < stock) {
        inputCantidad.value = valorActual + 1;
    }
}

function decrementarCantidad() {
    const inputCantidad = document.getElementById('cantidad_producto');
    let valorActual = parseInt(inputCantidad.value);
    if (valorActual > 1) {
        inputCantidad.value = valorActual - 1;
    }
}

