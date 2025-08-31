let allProducts = []; // Array para almacenar todos los productos
let currentIndex = 0; // Índice actual de productos mostrados
const productsPerLoad = 8; // Cantidad de productos a cargar cada vez
let categoriaActual = ''; // Variable para mantener la categoría seleccionada

$(document).ready(function () {
    // Agregar estilos CSS para la animación
    const style = document.createElement('style');
    style.textContent = `
        .producto-nuevo {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.5s ease, transform 0.5s ease;
        }
        .producto-nuevo.mostrar {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    // Manejar clicks en los botones de categoría
    $('.filter-tope-group button').click(function () {
        // Remover clase activa de todos los botones
        $('.filter-tope-group button').removeClass('how-active1');
        // Agregar clase activa al botón clickeado
        $(this).addClass('how-active1');

        // Obtener el texto del botón (nombre de la categoría)
        const categoria = $(this).text().trim();
        categoriaActual = categoria === 'TODOS' ? '' : categoria;

        // Reiniciar el índice y limpiar el contenedor
        currentIndex = 0;
        $('#catalogo_productos').empty();

        // Obtener productos con la nueva categoría
        obtenerProductos();
    });
    obtenerCategorias();
    // Cargar todos los productos inicialmente
    obtenerProductos();

});

function obtenerCategorias() {
    fetch('../admin/rest_apis/api_listar_categorias.php')
        .then(response => response.json())
        .then(data => {
            const filterContainer = $('.filter-tope-group');

            // Limpiar los botones existentes
            filterContainer.empty();

            // Crear contenedor para vista desktop
            const desktopView = $('<div class="desktop-filter w-100 flex-w flex-l-m"></div>');

            // Crear contenedor para vista móvil
            const mobileView = $(`
                <div class="mobile-filter w-100 d-none">
                    <select class="form-select select-category w-100 p-2">
                        <option value="TODOS">TODOS</option>
                    </select>
                </div>
            `);

            // Agregar el botón TODOS a la vista desktop
            desktopView.append(`
                <button class="stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 how-active1">
                    TODOS
                </button>
            `);

            // Agregar las categorías a ambas vistas
            data.data.categorias_catalogo.forEach(categoria => {
                // Agregar botón a vista desktop
                desktopView.append(`
                    <button class="stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5">
                        ${categoria.categoria_nombre}
                    </button>
                `);

                // Agregar opción al select móvil
                mobileView.find('select').append(`
                    <option value="${categoria.categoria_nombre}">${categoria.categoria_nombre}</option>
                `);
            });

            // Agregar ambas vistas al contenedor
            filterContainer.append(desktopView);
            filterContainer.append(mobileView);

            // Función para manejar el cambio de categoría
            function handleCategoryChange(categoria) {
                $('.desktop-filter button').removeClass('how-active1');
                $(`.desktop-filter button:contains('${categoria}')`).addClass('how-active1');
                categoriaActual = categoria === 'TODOS' ? '' : categoria;
                currentIndex = 0;
                obtenerProductos(); // Esto ahora mostrará los skeletons automáticamente
            }

            // Event listeners para desktop
            $('.desktop-filter button').click(function () {
                const categoria = $(this).text().trim();
                handleCategoryChange(categoria);
                // Sincronizar select móvil
                $('.select-category').val(categoria);
            });

            // Event listener para móvil
            $('.select-category').change(function () {
                const categoria = $(this).val();
                handleCategoryChange(categoria);
            });

            // Función para cambiar entre vistas según el ancho de la pantalla
            function handleResponsiveView() {
                if (window.innerWidth < 768) {
                    $('.desktop-filter').addClass('d-none');
                    $('.mobile-filter').removeClass('d-none');
                } else {
                    $('.desktop-filter').removeClass('d-none');
                    $('.mobile-filter').addClass('d-none');
                }
            }

            // Ejecutar inicialmente y agregar listener para resize
            handleResponsiveView();
            $(window).on('resize', handleResponsiveView);
        })
        .catch(error => console.error('Error:', error));
}

function mostrarSkeletons() {
    const contenedor = document.getElementById('catalogo_productos');
    contenedor.innerHTML = '';

    // Mostrar 8 skeletons (igual al número de productos por carga)
    for (let i = 0; i < productsPerLoad; i++) {
        contenedor.innerHTML += `
            <div class="col-sm-6 col-md-4 col-lg-3 p-b-35">
                <div class="producto-skeleton">
                    <div class="producto-skeleton-img skeleton"></div>
                    <div class="p-3">
                        <div class="producto-skeleton-text skeleton"></div>
                        <div class="producto-skeleton-price skeleton"></div>
                    </div>
                </div>
            </div>
        `;
    }
}

function obtenerProductos() {
    // Mostrar skeletons mientras se cargan los productos
    mostrarSkeletons();

    // Construir la URL con el parámetro de categoría si existe
    let url = '../admin/rest_apis/api_listar_productos.php';
    if (categoriaActual) {
        url += `?categoria=${encodeURIComponent(categoriaActual)}`;
    }

    fetch(url)
        .then(response => response.json())
        .then(data => {
            allProducts = data.data.productos_catalogo;
            // Mostrar productos inmediatamente cuando los recibimos
            const contenedor = document.getElementById('catalogo_productos');
            contenedor.innerHTML = ''; // Limpiar los skeletons

            // Verificar si hay productos
            if (allProducts && allProducts.length > 0) {
                mostrarProductos();
                actualizarBotonCargarMas();
            } else {
                // Mostrar mensaje cuando no hay productos
                contenedor.innerHTML = `
                    <div class="col-12 text-center p-t-50 p-b-50">
                        <div class="alert alert-danger" style="max-width: 500px; margin: 0 auto;">
                            <i class="zmdi zmdi-info-outline mr-2" style="font-size: 24px; vertical-align: middle;"></i>
                            <span style="font-size: 16px;">
                                ${categoriaActual ?
                        `No hay productos disponibles en la categoría "${categoriaActual}"` :
                        'No hay productos disponibles en este momento'}
                            </span>
                        </div>
                    </div>
                `;

                // Ocultar el botón "Cargar más" si no hay productos
                const botonContainer = document.getElementById('load_more_container');
                if (botonContainer) {
                    botonContainer.innerHTML = '';
                }
            }
        })
        .catch(error => {
            console.error('Error:', error);
            // En caso de error, también limpiar los skeletons
            document.getElementById('catalogo_productos').innerHTML = `
                <div class="col-12 text-center">
                    <p class="alert alert-danger">Error al cargar los productos. Por favor, intente nuevamente.</p>
                </div>
            `;
        });
}

function mostrarProductos() {
    const ruta = "../admin/vista/plantilla/assets/img/productos/";
    const contenedor = document.getElementById('catalogo_productos');

    // Obtener el siguiente lote de productos
    const productosAMostrar = allProducts.slice(currentIndex, currentIndex + productsPerLoad);

    // Generar HTML para cada producto
    productosAMostrar.forEach((producto, index) => {
        const productoHTML = `
            <div class="col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item women producto-nuevo" 
                 style="transition-delay: ${index * 0.1}s">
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

    // Activar la animación después de un pequeño retraso
    setTimeout(() => {
        const nuevosProductos = document.querySelectorAll('.producto-nuevo:not(.mostrar)');
        nuevosProductos.forEach(producto => {
            producto.classList.add('mostrar');
        });
    }, 100);

    // Actualizar el índice actual
    currentIndex += productsPerLoad;

    // Actualizar visibilidad del botón "Cargar más"
    actualizarBotonCargarMas();
}

function actualizarBotonCargarMas() {
    let botonContainer = document.getElementById('load_more_container');

    // Si el contenedor no existe, créalo
    if (!botonContainer) {
        const contenedor = document.getElementById('catalogo_productos');
        botonContainer = document.createElement('div');
        botonContainer.id = 'load_more_container';
        botonContainer.className = 'w-100 d-flex justify-content-center p-t-45';
        contenedor.parentNode.insertBefore(botonContainer, contenedor.nextSibling);
    }

    // Actualizar el contenido del botón según si hay más productos para cargar
    if (currentIndex < allProducts.length) {
        botonContainer.innerHTML = `
            <button class="flex-c-m stext-101 cl0 size-103 bg1 bor1 hov-btn1 p-lr-15 trans-04" onclick="mostrarProductos()">
                Cargar más
            </button>
        `;
    } else {
        botonContainer.innerHTML = ''; // Remover el botón si no hay más productos
    }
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