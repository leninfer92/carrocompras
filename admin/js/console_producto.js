var t_producto;
function listar_producto() {
    let rol = document.getElementById('txt_id_rol').value;
    let ruta = "../vista/plantilla/assets/img/productos/";
    t_producto = $("#tabla_producto").DataTable({
        "ordering": true,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/producto/controlador_producto_listar.php",
        },
        "columns": [
            { "defaultContent": "" },
            {
                "data": "producto_nombre",
                render: function (data, type, row) {
                    return '<strong>' + data + '</strong>';
                }
            },
            { "data": "producto_presentacion" },
            { "data": "categoria_nombre" },
            //{ "data": "unidad_nombre" },
            { "data": "producto_stock" },
            { "data": "producto_precioventa" },
            {
                "data": "producto_foto",
                render: function (data, type, row) {
                    //return '<img class="avatar avatar-sm rounded" src="../' + data + '"></img>';
                    return '<img class="avatar avatar-sm rounded" src="' + ruta + (data || 'no-image.jpg') + '" onmouseover="mostrarImagenModal(\'' + ruta + (data || 'no-image.jpg') + '\')" data-bs-toggle="modal" data-bs-target="#imagenModal" style="cursor: pointer;"></img>';
                }
            },
            {
                "data": "producto_estatus",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<span class="badge bg-label-primary me-1">' + data + '</span>';
                    } else {
                        return '<span class="badge bg-label-danger me-1">' + data + '</span>';
                    }
                }
            },
            {
                "data": "producto_estatus",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<div class="dropdown"><button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown"><i class="bx bx-dots-vertical-rounded"></i></button><div class="dropdown-menu"><a class="dropdown-item editar" href="javascript:void(0);"><i class="bx bx-edit-alt me-1"></i> Editar</a></div></div>';
                    } else {
                        return '<div class="dropdown"><button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown"><i class="bx bx-dots-vertical-rounded"></i></button><div class="dropdown-menu"><a class="dropdown-item editar" href="javascript:void(0);"><i class="bx bx-edit-alt me-1"></i> Editar</a>' + (rol === "4" ? '' : '<a class="dropdown-item" href="javascript:void(0);"><i class="bx bx-trash me-1"></i> Borrar</a>') + '</div></div>';
                    }
                }
            },
        ],
        "fnRowCallback": function (nRow, aData, iDisplayIndex, iDisplayIndexFull) {
            $($(nRow).find("td")[4]).css('text-align', 'left');
        },
        "language": idioma_espanol,
        select: true
    });
    t_producto.on('draw.dt', function () {
        var PageInfo = $('#tabla_producto').DataTable().page.info();
        t_producto.column(0, { page: 'current' }).nodes().each(function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        });
    });
}

function mostrarImagenModal(src) {
    $('#imagenModalSrc').attr('src', src);
}

function AbrirModal() {
    $("#modal_registro").modal({ backdrop: 'static', keyboard: false });
    $("#modal_registro").modal('show');
    document.getElementById('div_error').style.display = "none";
    const imageView = document.getElementById("img-view");
    imageView.style.backgroundImage = "none";
    imageView.textContent = "Suba cualquier imagen desde el escritorio";
    imageView.style.border = "1px dashed #cccccc";
    imageView.style.backgroundSize = "auto";
    imageView.style.minHeight = "0";
    LimpiarModal();
}

function ListarCategoriaCombo() {
    $.ajax({
        url: '../controlador/producto/controlador_categoria_combolistar.php',
        type: 'POST',
    }).done(function (resp) {
        var data = JSON.parse(resp);
        var cadena = "";
        if (data.length > 0) {
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i][0] + "'>" + data[i][1] + "</option>";
            }
            document.getElementById('cbm_categoria').innerHTML = cadena;
            $('#cbm_categoria').selectpicker('refresh');
            document.getElementById('cbm_categoria_editar').innerHTML = cadena;
            $('#cbm_categoria_editar').selectpicker('refresh');
        } else {
            document.getElementById('cbm_categoria').innerHTML = "No se encontraron datos.";
            document.getElementById('cbm_categoria_editar').innerHTML = "No se encontraron datos.";
        }
    });
}

function ListarUnidadMedidaCombo() {
    $.ajax({
        url: '../controlador/producto/controlador_unidadmedida_combolistar.php',
        type: 'POST',
    }).done(function (resp) {
        var data = JSON.parse(resp);
        var cadena = "";
        if (data.length > 0) {
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i][0] + "'>" + data[i][1] + "</option>";
            }
            document.getElementById('cbm_unidadmedida').innerHTML = cadena;
            $('#cbm_unidadmedida').selectpicker('refresh');
            document.getElementById('cbm_unidadmedida_editar').innerHTML = cadena;
            $('#cbm_unidadmedida_editar').selectpicker('refresh');
        } else {
            document.getElementById('cbm_unidadmedida').innerHTML = "No se encontraron datos.";
            document.getElementById('cbm_unidadmedida_editar').innerHTML = "No se encontraron datos.";
        }
    });
}

function Registrar_Producto() {
    var producto = document.getElementById('txt_producto').value;
    var presentacion = document.getElementById('txt_presentacion').value;
    var idcategoria = document.getElementById('cbm_categoria').value;
    var idunidadmedida = document.getElementById('cbm_unidadmedida').value;
    var precioventa = document.getElementById('txt_precioventa').value;
    var descripcion = document.getElementById('txt_descripcion').value;
    var archivo = document.getElementById('imagen').value;

    var f = new Date();
    var archivo = $("#imagen").val();
    var extension = archivo.split('.').pop();
    var nombrearchivo = "IMG" + f.getDate() + "" + (f.getMonth() + 1) + "" + f.getFullYear() + "" + f.getHours() + "" + f.getMinutes() + "" + f.getSeconds() + "." + extension;

    var formData = new FormData();
    var foto = $("#imagen")[0].files[0];

    if (producto === '' || presentacion === '' || precioventa === '') {
        MensajeError(producto, presentacion, precioventa, 'div_error');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    formData.append('producto', producto);
    formData.append('presentacion', presentacion);
    formData.append('idcategoria', idcategoria);
    formData.append('idunidadmedida', idunidadmedida);
    formData.append('precioventa', precioventa);
    formData.append('descripcion', descripcion);
    formData.append('foto', foto);
    formData.append('nombrearchivo', nombrearchivo);

    $.ajax({
        url: '../controlador/producto/controlador_producto_registro.php',
        type: 'POST',
        data: formData,
        contentType: false,
        processData: false,
        success: function (resp) {
            if (isNaN(resp)) {
                document.getElementById('div_error').style.display = "block";
                document.getElementById('div_error').innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + resp;
                return swal({
                    icon: 'error',
                    text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
                    button: 'Entendido',
                });
            } else {
                if (resp > 0) {
                    document.getElementById('div_error').style.display = "none";
                    document.getElementById('div_error').innerHTML = "";
                    if (resp == 1) {
                        t_producto.ajax.reload();
                        LimpiarModal();
                        $("#modal_registro").modal('hide');
                        return swal({
                            icon: 'success',
                            text: 'Éxito, no se ha detectado errores. El registro se guardo correctamente.',
                            button: 'Entendido',
                        });
                    } else {
                        return swal({
                            icon: 'warning',
                            text: 'Lo sentimos, parece que se han detectado errores. El producto ingresado ya se encuentra registrado.',
                            button: 'Entendido',
                        });
                    }
                } else {
                    return swal({
                        icon: 'error',
                        text: 'Lo sentimos, parece que se han detectado errores. El registro no se pudo completar.',
                        button: 'Entendido',
                    });
                }
            }
        }
    });
    return false;
}

function Validar_Imagen() {
    document.getElementById("imagen").addEventListener("change", () => {
        var input = document.getElementById("imagen");
        var fileName = input.value;

        if (fileName === "") {
            return;
        }

        var idxDot = fileName.lastIndexOf(".") + 1;
        var extFile = fileName.substr(idxDot, fileName.length).toLowerCase();

        if (extFile !== "jpg" && extFile !== "jpeg" && extFile !== "png") {
            swal({
                icon: 'error',
                text: 'Lo sentimos, parece que se han detectado errores. Solo se aceptan imágenes, usted subió un archivo con extensión ' + extFile + '.',
                button: 'Entendido',
            });
            input.value = "";
            return;
        }

        if (input.files[0] && input.files[0].size > 1024 * 1024) {
            swal({
                icon: 'error',
                text: 'La imagen debe tener un tamaño máximo de 1 MB.',
                button: 'Entendido',
            });
            input.value = "";
            return;
        }
    });
}

function Visualizar_Imagen() {
    const inputFile = document.getElementById("imagen");
    const imageView = document.getElementById("img-view");

    inputFile.addEventListener("change", uploadImage);

    function uploadImage() {
        if (inputFile.files.length === 0) {
            imageView.style.backgroundImage = "none";
            imageView.textContent = "Suba cualquier imagen desde el escritorio";
            imageView.style.border = "1px dashed #cccccc";
            imageView.style.backgroundSize = "auto";
            imageView.style.minHeight = "0";
            return;
        }

        let imgLink = URL.createObjectURL(inputFile.files[0]);
        imageView.style.backgroundImage = `url(${imgLink})`;
        imageView.textContent = "";
        imageView.style.border = "1px dashed #cccccc";
        imageView.style.backgroundSize = "150px";
        imageView.style.minHeight = "200px";
    }
}

function MensajeError(producto, presentacion, precioventa, id) {
    var cadena = "";

    if (producto === "") {
        cadena += "El campo <strong>producto</strong> no debe quedar vacío.<br>";
    }

    if (presentacion === "") {
        cadena += "El campo <strong>presentaci&#243;n</strong> no debe quedar vacío.<br>";
    }

    if (precioventa === "") {
        cadena += "El campo <strong>precio de venta</strong> no debe quedar vacío.<br>";
    }

    var divError = document.getElementById(id);
    divError.style.display = "block";
    divError.innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + cadena;
}

function LimpiarModal() {
    document.getElementById('txt_producto').value = "";
    document.getElementById('txt_presentacion').value = "";
    document.getElementById('txt_precioventa').value = "";
    document.getElementById('txt_descripcion').value = "";
    document.getElementById('imagen').value = "";
}

$('#tabla_producto').on('click', '.editar', function () {
    var data = t_producto.row($(this).parents('tr')).data();
    if (t_producto.row(this).child.isShown()) {
        var data = t_producto.row(this).data();
    }
    $("#modal_editar").modal({ backdrop: 'static', keyboard: false });
    $("#modal_editar").modal('show');

    document.getElementById('txt_producto_id').value = data.producto_id;
    document.getElementById('txt_producto_editar').value = data.producto_nombre;
    document.getElementById('txt_presentacion_editar').value = data.producto_presentacion;
    document.getElementById('txt_precioventa_editar').value = data.producto_precioventa;
    document.getElementById('txt_descripcion_editar').value = data.producto_descripcion;
    $("#cbm_categoria_editar").selectpicker('val', data.categoria_id);
    $("#cbm_unidadmedida_editar").selectpicker('val', data.unidad_id);
    $("#cbm_estatus_editar").selectpicker('val', data.producto_estatus);

    const imageView = document.getElementById("img-view-editar");
    imageView.style.backgroundImage = "none";
    imageView.textContent = "Suba cualquier imagen desde el escritorio";
    imageView.style.border = "1px dashed #cccccc";
    imageView.style.backgroundSize = "auto";
    imageView.style.minHeight = "0";

    document.getElementById('imagen_editar').value = "";
    document.getElementById('btn_actualizar').style.display = "none";
    document.getElementById('div_error_editar').style.display = "none";
});

function Editar_Producto() {
    var id = document.getElementById('txt_producto_id').value;
    var producto = document.getElementById('txt_producto_editar').value;
    var presentacion = document.getElementById('txt_presentacion_editar').value;
    var precioventa = document.getElementById('txt_precioventa_editar').value;
    var descripcion = document.getElementById('txt_descripcion_editar').value;
    var estatus = document.getElementById('cbm_estatus_editar').value;
    var idcategoria = document.getElementById('cbm_categoria_editar').value;
    var idunidadmedida = document.getElementById('cbm_unidadmedida_editar').value;

    if (producto === '' || presentacion === '' || precioventa === '') {
        MensajeError(producto, presentacion, precioventa, 'div_error_editar');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/producto/controlador_editar_producto.php',
        type: 'POST',
        data: {
            id: id,
            producto: producto,
            presentacion: presentacion,
            precioventa: precioventa,
            descripcion: descripcion,
            estatus: estatus,
            idcategoria: idcategoria,
            idunidadmedida: idunidadmedida
        }
    }).done(function (resp) {
        if (isNaN(resp)) {
            document.getElementById('div_error_editar').style.display = "block";
            document.getElementById('div_error_editar').innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + resp;
            return swal({
                icon: 'error',
                text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
                button: 'Entendido',
            });
        } else {
            if (resp > 0) {
                document.getElementById('div_error_editar').style.display = "none";
                document.getElementById('div_error_editar').innerHTML = "";
                if (resp == 1) {
                    t_producto.ajax.reload();
                    $("#modal_editar").modal('hide');
                    swal({
                        icon: 'success',
                        text: 'Éxito, no se ha detectado errores. El registro se actualizó correctamente.',
                        button: 'Entendido',
                    });
                    TraerDatosUsuario();
                } else {
                    return swal({
                        icon: 'warning',
                        text: 'Lo sentimos, parece que se han detectado errores. El producto ingresado ya se encuentra registrado.',
                        button: 'Entendido',
                    });
                }
            } else {
                return swal({
                    icon: 'error',
                    text: 'Lo sentimos, parece que se han detectado errores. La actualización no se pudo completar.',
                    button: 'Entendido',
                });
            }
        }
    });
}

function OcultarBotonEditarFoto(){
    $('#imagen_editar').on('change', function() {
        if ($(this).val() !== '') {
            $('#btn_actualizar').show();
        } else {
            $('#btn_actualizar').hide();
        }
    });
}

function Editar_Foto() {
    var id = document.getElementById('txt_producto_id').value;
    var archivo = document.getElementById('imagen_editar').value;

    var f = new Date();
    var archivo = $("#imagen_editar").val();
    var extension = archivo.split('.').pop();
    var nombrearchivo = "IMG" + f.getDate() + "" + (f.getMonth() + 1) + "" + f.getFullYear() + "" + f.getHours() + "" + f.getMinutes() + "" + f.getSeconds() + "." + extension;
    var formData = new FormData();
    var foto = $("#imagen_editar")[0].files[0];

    if (archivo === '') {
        MensajeErrorEditarImagen(archivo, 'div_error_editar');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    formData.append('id', id);
    formData.append('foto', foto);
    formData.append('nombrearchivo', nombrearchivo);

    $.ajax({
        url: '../controlador/producto/controlador_editar_productoimagen.php',
        type: 'POST',
        data: formData,
        contentType: false,
        processData: false,
        success: function (resp) {
            if (resp != 0) {
                if (resp == 1) {
                    t_producto.ajax.reload();
                    $("#modal_editar").modal('hide');
                    swal({
                        icon: 'success',
                        text: 'Éxito, no se ha detectado errores. La foto se actualizó correctamente.',
                        button: 'Entendido',
                    });
                    TraerDatosPerfil();
                    TraerDatosUsuario();
                } else {
                    // Manejar otro tipo de respuesta (puede ser útil imprimir la respuesta en la consola)
                    console.error("Respuesta inesperada:", resp);
                }
            }
        }
    });
}

function Validar_Imagen_Editar() {
    document.getElementById("imagen_editar").addEventListener("change", () => {
        var input = document.getElementById("imagen_editar");
        var fileName = input.value;

        if (fileName === "") {
            return;
        }
        
        var idxDot = fileName.lastIndexOf(".") + 1;
        var extFile = fileName.substr(idxDot, fileName.length).toLowerCase();

        if (extFile !== "jpg" && extFile !== "jpeg" && extFile !== "png") {
            swal({
                icon: 'error',
                text: 'Lo sentimos, parece que se han detectado errores. Solo se aceptan imágenes, usted subió un archivo con extensión ' + extFile + '.',
                button: 'Entendido',
            });
            input.value = "";
            return;
        }

        if (input.files[0] && input.files[0].size > 1024 * 1024) {
            swal({
                icon: 'error',
                text: 'La imagen debe tener un tamaño máximo de 1 MB.',
                button: 'Entendido',
            });
            input.value = "";
            return;
        }
    });
}

function Visualizar_Imagen_Editar() {
    const inputFile = document.getElementById("imagen_editar");
    const imageView = document.getElementById("img-view-editar");

    inputFile.addEventListener("change", uploadImage);

    function uploadImage() {
        if (inputFile.files.length === 0) {
            imageView.style.backgroundImage = "none";
            imageView.textContent = "Suba cualquier imagen desde el escritorio";
            imageView.style.border = "1px dashed #cccccc";
            imageView.style.backgroundSize = "auto";
            imageView.style.minHeight = "0";
            return;
        }

        let imgLink = URL.createObjectURL(inputFile.files[0]);
        imageView.style.backgroundImage = `url(${imgLink})`;
        imageView.textContent = "";
        imageView.style.border = "1px dashed #cccccc";
        imageView.style.backgroundSize = "150px";
        imageView.style.minHeight = "200px";
    }
}

function MensajeErrorEditarImagen(archivo, id) {
    var cadena = "";

    if (archivo === "") {
        cadena += "El campo <strong>foto del producto</strong> no debe quedar vacío.<br>";
    }

    var divError = document.getElementById(id);
    divError.style.display = "block";
    divError.innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + cadena;
}