let carrito = [];
function agregarAlCarrito(producto, cantidad, talla) {
    // Buscar si el producto con la misma talla ya existe en el carrito
    const indiceExistente = carrito.findIndex(item =>
        item.id === producto.producto_id && item.talla === talla
    );

    // Convertir precio a número
    const precio = parseFloat(producto.producto_precioventa * 1.15);

    if (indiceExistente !== -1) {
        // Si existe, actualizar la cantidad y el subtotal
        carrito[indiceExistente].cantidad += cantidad;
        carrito[indiceExistente].subtotal = carrito[indiceExistente].precio * carrito[indiceExistente].cantidad;
    } else {
        // Si no existe, agregar nuevo item
        const productoEnCarrito = {
            id: producto.producto_id,
            nombre: producto.producto_nombre,
            precio: precio,
            cantidad: cantidad,
            talla: talla,
            imagen: producto.producto_foto,
            subtotal: precio * cantidad
        };
        carrito.push(productoEnCarrito);
    }

    actualizarCarritoUI();
    actualizarContadorCarrito();
}

function actualizarCarritoUI() {
    const carritoContainer = document.querySelector('.header-cart-content .header-cart-wrapitem');
    const totalContainer = document.querySelector('.header-cart-total');

    // Limpiar el contenido actual del carrito
    carritoContainer.innerHTML = '';

    // Agregar cada producto al carrito
    carrito.forEach((item, index) => {
        const itemHTML = `
            <li class="header-cart-item d-flex align-items-center m-b-12 p-3"
                style="border-radius: 12px; background-color: #f9f9f9; box-shadow: 0 2px 5px rgba(0,0,0,0.05); transition: box-shadow 0.3s ease;"
                onmouseover="this.style.boxShadow='0 4px 12px rgba(0,0,0,0.1)'"
                onmouseout="this.style.boxShadow='0 2px 5px rgba(0,0,0,0.05)'"
            >
                <!-- Imagen -->
                <div class="header-cart-item-img me-3" onclick="eliminarDelCarrito(${index})"
                    style="cursor: pointer; min-width: 100px; max-width: 100px; height: 100px; flex-shrink: 0;">
                    <img src="../admin/vista/plantilla/assets/img/productos/${item.imagen}" 
                        alt="IMG"
                        style="border-radius: 10px; width: 100%; height: 100%; object-fit: cover;">
                </div>
                <!-- Contenido + Botón -->
                <div class="d-flex justify-content-between align-items-center" style="flex-grow: 1;">
                    
                    <!-- Texto -->
                    <div class="header-cart-item-txt">
                    <span class="header-cart-item-name d-block mb-2" style="font-weight: 600; font-size: 16px;">
                        ${item.nombre}
                    </span>
                    <span class="header-cart-item-info d-block mb-1 text-muted" style="font-size: 14px;">
                        ${item.cantidad} x $${item.precio.toFixed(2)}
                    </span>
                    <span class="header-cart-item-info d-block text-muted" style="font-size: 14px;">
                        Talla: ${item.talla}
                    </span>
                    </div>
                    <!-- Botón eliminar -->
                    <button onclick="eliminarDelCarrito(${index})"
                            title="Eliminar del carrito"
                            class="bg3 hov-btn3 trans-04 text-white border-0 rounded-circle ms-3 d-flex align-items-center justify-content-center"
                            style="width: 34px; height: 34px; font-size: 16px; box-shadow: 0 2px 6px rgba(0,0,0,0.1);">
                    <i class="zmdi zmdi-delete"></i>
                    </button>
                </div>
            </li>
        `;
        carritoContainer.innerHTML += itemHTML;
    });

    // Si hay productos en el carrito, mostrar opciones de envío y pago
    if (carrito.length > 0) {
        const opcionesHTML = `
            <li class="w-full" style="margin-top: 20px;">
                <div style="background: linear-gradient(145deg, #f8f9fa, #ffffff); border-radius: 15px; padding: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
                    <!-- Título de opciones -->
                    <div style="text-align: center; margin-bottom: 25px;">
                        <h4 style="color: #333; font-size: 16px; font-weight: 600; margin: 0;">
                            Opciones de Compra
                        </h4>
                        <div style="width: 50px; height: 2px; background: #717fe0; margin: 8px auto 0;"></div>
                    </div>

                    <!-- Método de Envío -->
                    <div>
                        <label class="d-block mb-1" style="font-weight: 600; font-size: 14px; color: #555;">
                            <i class="zmdi zmdi-truck me-2" style="color: #717fe0;"></i>&nbsp&nbspMétodo de Envío
                        </label>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; padding-left: 10px;">
                            <label class="d-flex align-items-start" style="cursor: pointer; transition: all 0.3s ease; padding: 10px; border-radius: 10px; border: 1px solid transparent; hover:border-color: #717fe0;">
                                <input type="radio" name="metodo_envio" value="local" checked 
                                    style="margin-right: 8px; margin-top: 3px; cursor: pointer; accent-color: #717fe0;">
                                <div>
                                    <span style="font-size: 14px; font-weight: 500; color: #444;">Retiro en Local</span>
                                    <p style="font-size: 12px; color: #666; margin: 2px 0 0 0;">En nuestra tienda física</p>
                                </div>
                            </label>
                            <label class="d-flex align-items-start" style="cursor: pointer; transition: all 0.3s ease; padding: 10px; border-radius: 10px; border: 1px solid transparent; hover:border-color: #717fe0;">
                                <input type="radio" name="metodo_envio" value="envio" 
                                    style="margin-right: 8px; margin-top: 3px; cursor: pointer; accent-color: #717fe0;">
                                <div>
                                    <span style="font-size: 14px; font-weight: 500; color: #444;">Envío a Domicilio</span>
                                    <p style="font-size: 12px; color: #666; margin: 2px 0 0 0;">En la dirección indicada</p>
                                </div>
                            </label>
                        </div>
                    </div>
                    
                    <!-- Separador -->
                    <div style="width: 100%; height: 1px; background: #e6e6e6;"></div>
                    
                    <!-- Forma de Pago -->
                    <div class="mt-3">
                        <label class="d-block mb-1" style="font-weight: 600; font-size: 14px; color: #555;">
                            <i class="zmdi zmdi-card me-2" style="color: #717fe0;"></i>&nbsp&nbspForma de Pago
                        </label>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; padding-left: 10px;">
                            <label class="d-flex align-items-start" style="cursor: pointer; transition: all 0.3s ease; padding: 10px; border-radius: 10px; border: 1px solid transparent; hover:border-color: #717fe0;">
                                <input type="radio" name="forma_pago" value="transferencia" checked 
                                    style="margin-right: 8px; margin-top: 3px; cursor: pointer; accent-color: #717fe0;">
                                <div>
                                    <span style="font-size: 14px; font-weight: 500; color: #444;">Transferencia</span>
                                    <p style="font-size: 12px; color: #666; margin: 2px 0 0 0;">Transferencia directa</p>
                                </div>
                            </label>
                            <label class="d-flex align-items-start" style="cursor: pointer; transition: all 0.3s ease; padding: 10px; border-radius: 10px; border: 1px solid transparent; hover:border-color: #717fe0;">
                                <input type="radio" name="forma_pago" value="efectivo" 
                                    style="margin-right: 8px; margin-top: 3px; cursor: pointer; accent-color: #717fe0;">
                                <div>
                                    <span style="font-size: 14px; font-weight: 500; color: #444;">Efectivo</span>
                                    <p style="font-size: 12px; color: #666; margin: 2px 0 0 0;">Dinero en efectivo</p>
                                </div>
                            </label>
                        </div>
                    </div>

                    <!-- Separador -->
                    <div style="width: 100%; height: 1px; background: #e6e6e6;"></div>

                    <!-- Datos del Cliente -->
                    <div class="mt-3">
                        <label class="d-block mb-3" style="font-weight: 600; font-size: 14px; color: #555;">
                            <i class="zmdi zmdi-account me-2" style="color: #717fe0;"></i>&nbsp&nbspDatos del Cliente
                        </label>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                            <!-- Nombres -->
                            <div class="form-group" style="margin-bottom: 0 !important;">
                                <input type="text" id="clienteNombres" class="form-control" placeholder="Nombre completos"
                                    style="font-size: 14px; padding: 8px 12px; border-radius: 8px; border: 1px solid #ddd; width: 100%;">
                            </div>
                            <!-- Apellidos -->
                            <div class="form-group" style="margin-bottom: 0 !important;">
                                <input type="text" id="clienteApellidos" class="form-control" placeholder="Apellidos completos"
                                    style="font-size: 14px; padding: 8px 12px; border-radius: 8px; border: 1px solid #ddd; width: 100%;">
                            </div>
                            <!-- Nro identificación -->
                            <div class="form-group" style="margin-bottom: 0 !important;">
                                <input type="text" id="clienteCedula" class="form-control" placeholder="Cédula/RUC" oninput="permitirSoloNumeros('clienteCedula')"
                                    style="font-size: 14px; padding: 8px 12px; border-radius: 8px; border: 1px solid #ddd; width: 100%;">
                            </div>
                            <!-- Teléfono -->
                            <div class="form-group" style="margin-bottom: 0 !important;">
                                <input type="tel" id="clienteTelefono" class="form-control" placeholder="Teléfono" oninput="permitirSoloNumeros('clienteTelefono')"
                                    style="font-size: 14px; padding: 8px 12px; border-radius: 8px; border: 1px solid #ddd; width: 100%;">
                            </div>
                        </div>
                    </div>
                </div>
            </li>
        `;
        carritoContainer.innerHTML += opcionesHTML;
    }

    // Actualizar el total
    const total = carrito.reduce((sum, item) => sum + item.subtotal, 0);
    totalContainer.innerHTML = `Total: $${total.toFixed(2)}`;
}

function permitirSoloNumeros(inputId) {
    const input = document.getElementById(inputId);
    input.addEventListener("input", function () {
        this.value = this.value.replace(/\D/g, '');
    });
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarritoUI();
    actualizarContadorCarrito();
}

function actualizarContadorCarrito() {
    const contador = document.querySelector('.js-show-cart');
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    contador.setAttribute('data-notify', totalItems);
}

function generarTicket() {
    const generarTicketButton = document.getElementById('generarTicketButton');
    // Agregar clase de loading y cambiar contenido del botón
    generarTicketButton.disabled = true;
    generarTicketButton.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
        Procesando...
    `;
    generarTicketButton.classList.add('disabled');

    if (carrito.length === 0) {
        swal('Error', 'El carrito está vacío', 'error');
        // Restaurar botón
        generarTicketButton.disabled = false;
        generarTicketButton.innerHTML = 'Generar Ticket';
        generarTicketButton.classList.remove('disabled');
        return;
    }

    let clienteNombres = document.getElementById('clienteNombres').value;
    let clienteApellidos = document.getElementById('clienteApellidos').value;
    let clienteCedula = document.getElementById('clienteCedula').value;
    let clienteTelefono = document.getElementById('clienteTelefono').value;

    if (clienteNombres.trim() === '') {
        swal('Error', 'El nombre del cliente es requerido', 'error');
        // Restaurar botón
        generarTicketButton.disabled = false;
        generarTicketButton.innerHTML = 'Generar Ticket';
        generarTicketButton.classList.remove('disabled');
        return;
    }

    if (clienteApellidos.trim() === '') {
        swal('Error', 'Los apellidos del cliente son requeridos', 'error');
        // Restaurar botón
        generarTicketButton.disabled = false;
        generarTicketButton.innerHTML = 'Generar Ticket';
        generarTicketButton.classList.remove('disabled');
        return;
    }

    if (clienteCedula.trim() === '') {
        swal('Error', 'La cédula del cliente es requerida', 'error');
        // Restaurar botón
        generarTicketButton.disabled = false;
        generarTicketButton.innerHTML = 'Generar Ticket';
        generarTicketButton.classList.remove('disabled');
        return;
    }

    if (clienteTelefono.trim() === '') {
        swal('Error', 'El teléfono del cliente es requerido', 'error');
        // Restaurar botón
        generarTicketButton.disabled = false;
        generarTicketButton.innerHTML = 'Generar Ticket';
        generarTicketButton.classList.remove('disabled');
        return;
    }
    // Obtener opciones de compra
    const metodoEnvio = document.querySelector('input[name="metodo_envio"]:checked').value;
    const formaPago = document.querySelector('input[name="forma_pago"]:checked').value;
    const nroTicket = Math.random().toString(36).substr(2, 9).toUpperCase();

    // Crear objeto JSON con productos y opciones de compra
    const datosCompra = {
        cabecera: {
            cliente: {
                nombres: clienteNombres.toUpperCase(),
                apellidos: clienteApellidos.toUpperCase(),
                cedula: clienteCedula,
                telefono: clienteTelefono
            },
            opciones_compra: {
                metodo_envio: metodoEnvio.toUpperCase(),
                forma_pago: formaPago.toUpperCase(),
                nro_ticket: nroTicket
            }
        },
        detalles: carrito.map(item => ({
            id: item.id,
            nombre: item.nombre,
            precio: item.precio,
            cantidad: item.cantidad,
            talla: item.talla,
            imagen: item.imagen,
            subtotal: item.subtotal
        }))
    };

    let dataTicket = JSON.stringify(datosCompra);

    // Enviar datos a la API
    fetch('../admin/rest_apis/api_registrar_pedido_ticket.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: dataTicket
    })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                // Crear el contenido del ticket
                const ticketHTML = `
                    <div id="ticket" style="padding: 40px; font-family: 'Helvetica', sans-serif; max-width: 800px; margin: 0 auto; background-color: white;">
                        <!-- Encabezado -->
                        <div style="text-align: center; margin-bottom: 20px;">
                            <h1 style="color: #333; font-size: 28px; margin: 0; text-transform: uppercase; letter-spacing: 2px;">Fábrica de Pilotos</h1>
                            <h2 style="color: #666; font-size: 20px; margin: 2px 0; font-weight: normal;">Ticket de Compra</h2>
                            <div style="width: 100px; height: 3px; background-color: #333; margin: 10px auto;"></div>
                        </div>
                        <!-- Información de la compra -->
                        <div style="background-color: #f5f5f5; padding: 15px; border-radius: 10px; margin-bottom: 20px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                                <span style="color: #666;">Ticket #: ${nroTicket}</span>
                                <span style="color: #666;">Fecha: ${new Date().toLocaleString()}</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; margin-top: 3px;">
                                <span style="color: #666;">Método de envío: ${metodoEnvio === 'local' ? 'Retiro en local' : 'Envío a domicilio'}</span>
                                <span style="color: #666;">Forma de pago: ${formaPago === 'transferencia' ? 'Transferencia bancaria' : 'Dinero en efectivo'}</span>
                            </div>
                        </div>
                        <!-- Tabla de productos -->
                        <table style="width: 100%; border-collapse: collapse; margin: 20px 0; background-color: white; border-radius: 10px; overflow: hidden; box-shadow: 0 0 20px rgba(0,0,0,0.05);">
                            <thead>
                                <tr style="background-color: #333; color: white;">
                                    <th style="padding: 7px; text-align: center;">Imagen</th>
                                    <th style="padding: 7px; text-align: left;">Producto</th>
                                    <th style="padding: 7px; text-align: center;">Talla</th>
                                    <th style="padding: 7px; text-align: center;">Cantidad</th>
                                    <th style="padding: 7px; text-align: right;">Precio</th>
                                    <th style="padding: 7px; text-align: right;">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${carrito.map((item, index) => `
                                    <tr style="background-color: ${index % 2 === 0 ? '#f8f9fa' : '#f5f5f5'}">
                                        <td style="padding: 10px; text-align: center; border-bottom: 1px solid #eee;">
                                            <img src="../admin/vista/plantilla/assets/img/productos/${item.imagen}" alt="${item.nombre}" 
                                                style="width: 65px; height: 65px; object-fit: cover; border-radius: 5px;">
                                        </td>
                                        <td style="padding: 10px; text-align: left; border-bottom: 1px solid #eee;">
                                            <div style="font-weight: bold;">${item.nombre}</div>
                                        </td>
                                        <td style="padding: 10px; text-align: center; border-bottom: 1px solid #eee;">${item.talla}</td>
                                        <td style="padding: 10px; text-align: center; border-bottom: 1px solid #eee;">${item.cantidad}</td>
                                        <td style="padding: 10px; text-align: right; border-bottom: 1px solid #eee;">$${item.precio.toFixed(2)}</td>
                                        <td style="padding: 10px; text-align: right; border-bottom: 1px solid #eee;">$${item.subtotal.toFixed(2)}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                            <tfoot>
                                <tr style="background-color: #f5f5f5;">
                                    <td colspan="5" style="padding: 10px; text-align: right; font-weight: bold; border-top: 2px solid #333;">Total:</td>
                                    <td style="padding: 10px; text-align: right; font-weight: bold; border-top: 2px solid #333;">
                                        $${carrito.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2)}
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                        ${formaPago === 'transferencia' ? `
                        <!-- Información de pago -->
                        <div style="background: #f5f5f5; padding: 10px; border-radius: 8px; margin-top: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
                            <div style="display: flex; align-items: center; margin-bottom: 10px;">
                                <i class="zmdi zmdi-card" style="color: #717fe0; font-size: 14px; margin-right: 4px;"></i>
                                <h3 style="color: #333; font-size: 12px; margin: 0; font-weight: 600;">Información de Pago</h3>
                            </div>
                            <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px;">
                                <div style="background-color: white; padding: 4px 6px; border-radius: 4px; border: 1px solid #eee;">
                                    <p style="margin: 0; font-size: 9px; color: #666;">Banco</p>
                                    <p style="margin: 1px 0 0 0; font-size: 10px; color: #333; font-weight: 500;">Pichincha</p>
                                </div>
                                <div style="background-color: white; padding: 4px 6px; border-radius: 4px; border: 1px solid #eee;">
                                    <p style="margin: 0; font-size: 9px; color: #666;">Tipo cuenta</p>
                                    <p style="margin: 1px 0 0 0; font-size: 10px; color: #333; font-weight: 500;">Ahorros</p>
                                </div>
                                <div style="background-color: white; padding: 4px 6px; border-radius: 4px; border: 1px solid #eee;">
                                    <p style="margin: 0; font-size: 9px; color: #666;">N° cuenta</p>
                                    <p style="margin: 1px 0 0 0; font-size: 10px; color: #333; font-weight: 500;">2204437789</p>
                                </div>
                                <div style="background-color: white; padding: 4px 6px; border-radius: 4px; border: 1px solid #eee;">
                                    <p style="margin: 0; font-size: 9px; color: #666;">CI/RUC</p>
                                    <p style="margin: 1px 0 0 0; font-size: 10px; color: #333; font-weight: 500;">1234567890</p>
                                </div>
                                <div style="background-color: white; padding: 4px 6px; border-radius: 4px; border: 1px solid #eee;">
                                    <p style="margin: 0; font-size: 9px; color: #666;">Titular</p>
                                    <p style="margin: 1px 0 0 0; font-size: 10px; color: #333; font-weight: 500;">Fábrica de Pilotos</p>
                                </div>
                            </div>
                        </div>
                        ` : ''}
                        <!-- Pie de página -->
                        <div style="margin-top: 40px; text-align: center; color: #666;">
                            <div style="width: 100%; height: 1px; background-color: #ddd; margin: 20px 0;"></div>
                            <p style="margin: 5px 0; font-size: 14px;">Precios incluyen IVA</p>
                            <p style="margin: 5px 0; font-size: 12px;">Para cualquier consulta, contáctenos al +593 98 869 9655</p>
                        </div>
                    </div>
                `;
                // Crear un contenedor temporal para el ticket
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = ticketHTML;
                document.body.appendChild(tempDiv);
                // Convertir el ticket a imagen y luego a PDF
                html2canvas(tempDiv.firstElementChild, {
                    scale: 2,
                    backgroundColor: '#ffffff'
                }).then(canvas => {
                    // Crear PDF
                    const imgData = canvas.toDataURL('image/png');
                    const pdf = new jspdf.jsPDF({
                        orientation: 'portrait',
                        unit: 'mm',
                        format: 'a4'
                    });
                    const imgWidth = 210; // A4 width in mm
                    const pageHeight = 297; // A4 height in mm
                    const imgHeight = canvas.height * imgWidth / canvas.width;
                    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
                    pdf.save('Ticket de compra.pdf');
                    // Limpiar
                    document.body.removeChild(tempDiv);
                    // Mostrar mensaje de éxito y limpiar carrito
                    swal('¡Éxito!', 'Ticket enviado y generado correctamente', 'success')
                        .then(() => {
                            carrito = [];
                            actualizarCarritoUI();
                            actualizarContadorCarrito();
                            $('.js-panel-cart').removeClass('show-header-cart');
                            // Restaurar botón
                            generarTicketButton.disabled = false;
                            generarTicketButton.innerHTML = 'Generar Ticket';
                            generarTicketButton.classList.remove('disabled');
                        });
                });
            } else {
                swal('Advertencia', 'Error al registrar el ticket: ' + data.message, 'error');
                // Restaurar botón
                generarTicketButton.disabled = false;
                generarTicketButton.innerHTML = 'Generar Ticket';
                generarTicketButton.classList.remove('disabled');
            }
        })
        .catch(error => {
            swal('Advertencia', 'Error en la petición: ' + error, 'error');
            // Restaurar botón
            generarTicketButton.disabled = false;
            generarTicketButton.innerHTML = 'Generar Ticket';
            generarTicketButton.classList.remove('disabled');
        });
    return;
}