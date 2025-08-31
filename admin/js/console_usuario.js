var t_usuario;
function listar_usuario() {
    let rol = document.getElementById('txt_id_rol').value;
    let ruta = "../vista/plantilla/assets/img/avatars/";
    t_usuario = $("#tabla_usuario").DataTable({
        "ordering": true,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/usuario/controlador_usuario_listar.php",
        },
        "columns": [
            { "defaultContent": "" },
            {
                "data": "usuario_nombre",
                render: function (data, type, row) {
                    return '<strong>' + data + '</strong>';
                }
            },
            { "data": "persona" },
            { "data": "rol_nombre" },
            { "data": "usuario_email" },
            {
                "data": "usuario_imagen",
                render: function (data, type, row) {
                    return '<img class="avatar avatar-sm rounded" src="' + ruta + data + '" onmouseover="mostrarImagenModal(\'' + ruta + data + '\')" data-bs-toggle="modal" data-bs-target="#imagenModal" style="cursor: pointer;"></img>';
                }
            },
            {
                "data": "usuario_estatus",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<span class="badge bg-label-primary me-1">' + data + '</span>';
                    } else {
                        return '<span class="badge bg-label-danger me-1">' + data + '</span>';
                    }
                }
            },
            {
                "data": "usuario_estatus",
                render: function (data, type, row) {
                    if (data === "ACTIVO") {
                        return '<div class="dropdown"><button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown"><i class="bx bx-dots-vertical-rounded"></i></button><div class="dropdown-menu"><a class="dropdown-item editar" href="javascript:void(0);"><i class="bx bx-edit-alt me-1"></i> Editar</a></div></div>';
                    } else {
                        return '<div class="dropdown"><button type="button" class="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown"><i class="bx bx-dots-vertical-rounded"></i></button><div class="dropdown-menu"><a class="dropdown-item editar" href="javascript:void(0);"><i class="bx bx-edit-alt me-1"></i> Editar</a>' + (rol === "4" ? '' : '<a class="dropdown-item borrar" href="javascript:void(0);"><i class="bx bx-trash me-1"></i> Borrar</a>') + '</div></div>';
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
    t_usuario.on('draw.dt', function () {
        var PageInfo = $('#tabla_usuario').DataTable().page.info();
        t_usuario.column(0, { page: 'current' }).nodes().each(function (cell, i) {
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

function ListarPersonaCombo() {
    $.ajax({
        url: '../controlador/usuario/controlador_persona_combolistar.php',
        type: 'POST',
    }).done(function (resp) {
        var data = JSON.parse(resp);
        var cadena = "";
        if (data.length > 0) {
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i][0] + "'>" + data[i][1] + "</option>";
            }
            document.getElementById('cbm_persona').innerHTML = cadena;
            $('#cbm_persona').selectpicker('refresh');
            document.getElementById('cbm_persona_editar').innerHTML = cadena;
            $('#cbm_persona_editar').selectpicker('refresh');
        } else {
            document.getElementById('cbm_persona').innerHTML = "No se encontraron datos.";
            document.getElementById('cbm_persona_editar').innerHTML = "No se encontraron datos.";
        }
    });
}

function ListarRolCombo() {
    $.ajax({
        url: '../controlador/usuario/controlador_rol_combolistar.php',
        type: 'POST',
    }).done(function (resp) {
        var data = JSON.parse(resp);
        var cadena = "";
        if (data.length > 0) {
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i][0] + "'>" + data[i][1] + "</option>";
            }
            document.getElementById('cbm_rol').innerHTML = cadena;
            $('#cbm_rol').selectpicker('refresh');
            document.getElementById('cbm_rol_editar').innerHTML = cadena;
            $('#cbm_rol_editar').selectpicker('refresh');
        } else {
            document.getElementById('cbm_rol').innerHTML = "No se encontraron datos.";
            document.getElementById('cbm_rol_editar').innerHTML = "No se encontraron datos.";
        }
    });
}

function Registrar_Usuario() {
    var usuario = document.getElementById('txt_usuario').value;
    var password = document.getElementById('txt_password').value;
    var email = document.getElementById('txt_email').value;
    var idpersona = document.getElementById('cbm_persona').value;
    var idrol = document.getElementById('cbm_rol').value;
    var archivo = document.getElementById('imagen').value;

    var f = new Date();
    var archivo = $("#imagen").val();
    var extension = archivo.split('.').pop();
    var nombrearchivo = "IMG" + f.getDate() + "" + (f.getMonth() + 1) + "" + f.getFullYear() + "" + f.getHours() + "" + f.getMinutes() + "" + f.getSeconds() + "." + extension;

    var formData = new FormData();
    var foto = $("#imagen")[0].files[0];

    if (usuario === '' || password === '' || email === '') {
        MensajeError(usuario, password, email, 'div_error');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    if (Validar_Email(email) == false) {
        swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
        return MensajeErrorEmail('div_error');
    }

    formData.append('usuario', usuario);
    formData.append('password', password);
    formData.append('email', email);
    formData.append('idpersona', idpersona);
    formData.append('idrol', idrol);
    formData.append('foto', foto);
    formData.append('nombrearchivo', nombrearchivo);

    $.ajax({
        url: '../controlador/usuario/controlador_usuario_registro.php',
        type: 'POST',
        data: formData,
        contentType: false,
        processData: false,
        success: function (resp) {
            if (resp != 0) {
                if (resp == 1) {
                    t_usuario.ajax.reload();
                    $("#modal_registro").modal('hide');
                    return swal({
                        icon: 'success',
                        text: 'Éxito, no se ha detectado errores. El registro se guardo correctamente.',
                        button: 'Entendido',
                    });
                } else {
                    return swal({
                        icon: 'warning',
                        text: 'Lo sentimos, parece que se han detectado errores. El usuario o correo ingresado ya se encuentra registrado.',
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

function Validar_Email(email) {
    var regex = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    return regex.test(email) ? true : false;
}

function MensajeError(usuario, password, email, id) {
    var cadena = "";

    if (usuario === "") {
        cadena += "El campo <strong>usuario</strong> no debe quedar vacío.<br>";
    }

    if (password === "") {
        cadena += "El campo <strong>contrase&#241;a</strong> no debe quedar vacío.<br>";
    }

    if (email === "") {
        cadena += "El campo <strong>correo</strong> no debe quedar vacío.<br>";
    }

    var divError = document.getElementById(id);
    divError.style.display = "block";
    divError.innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + cadena;
}

function MensajeErrorEmail(id) {
    var cadena = "";
    cadena += "El formato del <strong>correo</strong> es incorrecto.<br>";

    var divError = document.getElementById(id);
    divError.style.display = "block";
    divError.innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + cadena;
}

function LimpiarModal() {
    document.getElementById('txt_usuario').value = "";
    document.getElementById('txt_password').value = "";
    document.getElementById('txt_email').value = "";
    document.getElementById('imagen').value = "";
}

function TraerDatosUsuario() {
    var id = document.getElementById('txt_id_usuario').value;
    $.ajax({
        url: '../controlador/usuario/controlador_traerdatos_usuario.php',
        type: 'POST',
        data: {
            id: id
        }
    }).done(function (resp) {
        var data = JSON.parse(resp);
        if (data.length > 0) {
            document.getElementById('usu_nav').innerHTML = data[0][1];
            document.getElementById('rol_nav').innerHTML = data[0][8];
            document.getElementById('usu_img_nav').src = "../vista/plantilla/assets/img/avatars/" + data[0][7];
            document.getElementById('usu_img_options').src = "../vista/plantilla/assets/img/avatars/" + data[0][7];
        }
    })
}

$('#tabla_usuario').on('click', '.editar', function () {
    var data = t_usuario.row($(this).parents('tr')).data();
    if (t_usuario.row(this).child.isShown()) {
        var data = t_usuario.row(this).data();
    }
    $("#modal_editar").modal({ backdrop: 'static', keyboard: false });
    $("#modal_editar").modal('show');

    document.getElementById('txt_usuario_id').value = data.usuario_id;
    document.getElementById('txt_usuario_editar').value = data.usuario_nombre;
    document.getElementById('txt_email_editar').value = data.usuario_email;
    $("#cbm_persona_editar").selectpicker('val', data.persona_id);
    $("#cbm_rol_editar").selectpicker('val', data.rol_id);
    $("#cbm_estatus_editar").selectpicker('val', data.usuario_estatus);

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

function Editar_Usuario() {
    var id = document.getElementById('txt_usuario_id').value;
    var estatus = document.getElementById('cbm_estatus_editar').value;
    var email = document.getElementById('txt_email_editar').value;
    var idpersona = document.getElementById('cbm_persona_editar').value;
    var idrol = document.getElementById('cbm_rol_editar').value;

    if (email === '') {
        MensajeErrorEditar(email, 'div_error_editar');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    if (Validar_Email(email) == false) {
        swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
        return MensajeErrorEmail('div_error_editar');
    }

    $.ajax({
        url: '../controlador/usuario/controlador_editar_usuario.php',
        type: 'POST',
        data: {
            id: id,
            estatus: estatus,
            email: email,
            idpersona: idpersona,
            idrol: idrol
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
                    t_usuario.ajax.reload();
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
                        text: 'Lo sentimos, parece que se han detectado errores. El correo ingresado ya se encuentra registrado.',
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

function MensajeErrorEditar(email, id) {
    var cadena = "";

    if (email === "") {
        cadena += "El campo <strong>correo</strong> no debe quedar vacío.<br>";
    }

    var divError = document.getElementById(id);
    divError.style.display = "block";
    divError.innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + cadena;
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
    var id = document.getElementById('txt_usuario_id').value;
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
        url: '../controlador/usuario/controlador_editar_usuario_imagenprofile.php',
        type: 'POST',
        data: formData,
        contentType: false,
        processData: false,
        success: function (resp) {
            if (resp != 0) {
                if (resp == 1) {
                    t_usuario.ajax.reload();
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
        cadena += "El campo <strong>avatar</strong> no debe quedar vacío.<br>";
    }

    var divError = document.getElementById(id);
    divError.style.display = "block";
    divError.innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + cadena;
}

function Editar_Foto_Profile() {
    var id = document.getElementById('txt_id_usuario').value;
    var archivo = document.getElementById('imagen_editar_profile').value;

    var f = new Date();
    var archivo = $("#imagen_editar_profile").val();
    var extension = archivo.split('.').pop();
    var nombrearchivo = "IMG" + f.getDate() + "" + (f.getMonth() + 1) + "" + f.getFullYear() + "" + f.getHours() + "" + f.getMinutes() + "" + f.getSeconds() + "." + extension;
    var formData = new FormData();
    var foto = $("#imagen_editar_profile")[0].files[0];

    if (archivo === '') {
        MensajeErrorEditarImagen(archivo, 'div_error_editar_img_profile');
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
        url: '../controlador/usuario/controlador_editar_usuario_imagenprofile.php',
        type: 'POST',
        data: formData,
        contentType: false,
        processData: false,
        success: function (resp) {
            if (resp != 0) {
                if (resp == 1) {
                    swal({
                        icon: 'success',
                        text: 'Éxito, no se ha detectado errores. La foto se actualizó correctamente.',
                        button: 'Entendido',
                    });
                    TraerDatosPerfil();
                    TraerDatosUsuario();
                    document.getElementById('imagen_editar_profile').value = "";
                } else {
                    // Manejar otro tipo de respuesta (puede ser útil imprimir la respuesta en la consola)
                    console.error("Respuesta inesperada:", resp);
                }
            }
        }
    });
}

function Validar_Imagen_Editar_Profile() {
    document.getElementById("imagen_editar_profile").addEventListener("change", () => {
        var input = document.getElementById("imagen_editar_profile");
        var fileName = input.value;
        var idxDot = fileName.lastIndexOf(".") + 1;
        var extFile = fileName.substr(idxDot, fileName.length).toLowerCase();

        if (extFile !== "jpg" && extFile !== "jpeg" && extFile !== "png") {
            swal({
                icon: 'error',
                text: 'Solo se aceptan imágenes con extensión png, jpg, jpeg. Usted subió un archivo con extensión ' + extFile + '.',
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


function Editar_Profile() {
    var id = document.getElementById('txt_id_usuario').value;
    var nombres = document.getElementById('txt_nombres_profile').value;
    var apepat = document.getElementById('txt_apepat_profile').value;
    var apemat = document.getElementById('txt_apemat_profile').value;
    var tdocumento = document.getElementById('cbm_tdocumento_profile').value;
    var ndocumento = document.getElementById('txt_nro_profile').value;
    var sexo = document.getElementById('cbm_sexo_profile').value;
    var telefono = document.getElementById('txt_telefono_profile').value;

    if (nombres === '' || apepat === '' || apemat === '' || ndocumento === '' || telefono === '') {
        MensajeErrorEditarProfile(nombres, apepat, apemat, ndocumento, telefono, 'div_error_editar_profile');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/usuario/controlador_editar_profile.php',
        type: 'POST',
        data: {
            id: id,
            nombres: nombres,
            apepat: apepat,
            apemat: apemat,
            tdocumento: tdocumento,
            ndocumento: ndocumento,
            sexo: sexo,
            telefono: telefono,
        }
    }).done(function (resp) {
        if (isNaN(resp)) {
            document.getElementById('div_error_editar_profile').style.display = "block";
            document.getElementById('div_error_editar_profile').innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + resp;
            return swal({
                icon: 'error',
                text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
                button: 'Entendido',
            });
        } else {
            if (resp > 0) {
                document.getElementById('div_error_editar_profile').style.display = "none";
                document.getElementById('div_error_editar_profile').innerHTML = "";
                if (resp == 1) {
                    swal({
                        icon: 'success',
                        text: 'Éxito, no se ha detectado errores. El registro se actualizó correctamente.',
                        button: 'Entendido',
                    });
                    TraerDatosPerfil();
                } else {
                    return swal({
                        icon: 'warning',
                        text: 'Lo sentimos, parece que se han detectado errores. La persona ingresada ya se encuentra registrada.',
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

function MensajeErrorEditarProfile(nombres, apepat, apemat, ndocumento, telefono, id) {
    var cadena = "";

    if (nombres === "") {
        cadena += "El campo <strong>nombres</strong> no debe quedar vacío.<br>";
    }

    if (apepat === "") {
        cadena += "El campo <strong>apellido paterno</strong> no debe quedar vacío.<br>";
    }

    if (apemat === "") {
        cadena += "El campo <strong>apellido materno</strong> no debe quedar vacío.<br>";
    }

    if (ndocumento === "") {
        cadena += "El campo <strong>n° de documento</strong> no debe quedar vacío.<br>";
    }

    if (telefono === "") {
        cadena += "El campo <strong>tel&#233;fono</strong> no debe quedar vacío.<br>";
    }

    var divError = document.getElementById(id);
    divError.style.display = "block";
    divError.innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + cadena;
}

function Editar_Contraseña() {
    var id = document.getElementById('txt_id_usuario').value;
    var contraactual = document.getElementById('txt_contraactualhidden_profile').value;
    var contraactualescrita = document.getElementById('txt_contraactual_profile').value;
    var contranueva = document.getElementById('txt_contranueva_profile').value;
    var contrarepetir = document.getElementById('txt_contrarepet_profile').value;

    if (contraactualescrita === '' || contranueva === '' || contrarepetir === '') {
        MensajeErrorEditarContraseña(contraactualescrita, contranueva, contrarepetir, 'div_error_editar_contraseña');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    if (contranueva != contrarepetir) {
        MensajeErrorEditarContraseñaCoincidir('div_error_editar_contraseña');
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/usuario/controlador_editar_usuario_contraprofile.php',
        type: 'POST',
        data: {
            id: id,
            contraactual: contraactual,
            contraactualescrita: contraactualescrita,
            contranueva: contranueva
        }
    }).done(function (resp) {
        if (isNaN(resp)) {
            document.getElementById('div_error_editar_contraseña').style.display = "block";
            document.getElementById('div_error_editar_contraseña').innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + resp;
            return swal({
                icon: 'error',
                text: 'Lo sentimos, parece que se han detectado errores. Por favor, revise los campos resaltados.',
                button: 'Entendido',
            });
        } else {
            if (resp > 0) {
                document.getElementById('div_error_editar_contraseña').style.display = "none";
                document.getElementById('div_error_editar_contraseña').innerHTML = "";
                if (resp == 1) {
                    swal({
                        icon: 'success',
                        text: 'Éxito, no se ha detectado errores. La contraseña se actualizó correctamente.',
                        button: 'Entendido',
                    }).then((result) => {
                        CerrarSesion();;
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

function MensajeErrorEditarContraseña(contraactualescrita, contranueva, contrarepetir, id) {
    var cadena = "";

    if (contraactualescrita === "") {
        cadena += "El campo <strong>contrase&#241;a actual</strong> no debe quedar vacío.<br>";
    }

    if (contranueva === "") {
        cadena += "El campo <strong>nueva contrase&#241;a</strong> no debe quedar vacío.<br>";
    }

    if (contrarepetir === "") {
        cadena += "El campo <strong>repetir contrase&#241;a</strong> no debe quedar vacío.<br>";
    }

    var divError = document.getElementById(id);
    divError.style.display = "block";
    divError.innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + cadena;
}

function MensajeErrorEditarContraseñaCoincidir(id) {
    var cadena = "La <strong>nueva contrase&#241;a</strong> y <strong>repetir contrase&#241;a</strong> no coinciden.<br>";

    var divError = document.getElementById(id);
    divError.style.display = "block";
    divError.innerHTML = "<strong>Revise los siguientes campos:</strong><br>" + cadena;
}