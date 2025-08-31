function Verificar_Usuario() {
    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;

    document.getElementById('username-error').innerHTML = '';
    document.getElementById('password-error').innerHTML = '';

    if (!username) {
        document.getElementById('username-error').innerHTML = 'Se requiere el usuario.';
    }

    if (!password) {
        document.getElementById('password-error').innerHTML = 'Se requiere la contrase&#241;a.';
    }

    if (!username || !password) {
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. Por favor, revisa los campos resaltados.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/usuario/controlador_verificar_usuario.php',
        type: 'POST',
        data: {
            username: username,
            password: password
        }
    }).done(function (resp) {
        var data = JSON.parse(resp);
        if (resp == 0) {
            return swal({
                icon: 'error',
                text: 'Lo sentimos, parece que se han detectado errores. Usuario y/o contraseña incorrecta.',
                button: 'Entendido',
            });
        } else {
            if (data.usuario_estatus === "ACTIVO") {
                $.ajax({
                    url: '../controlador/usuario/controlador_crear_session.php',
                    type: 'POST',
                    data: {
                        idusuario: data.usuario_id,
                        usuario: data.usuario_nombre,
                        rol: data.rol_id
                    }
                }).done(function (resp) {
                    swal({
                        icon: 'success',
                        text: '¡Has iniciado sesión correctamente!',
                        button: 'Entendido',
                    }).then((result) => {
                        location.reload();
                    });
                })
            } else {
                return swal({
                    icon: 'error',
                    text: 'Lo sentimos, parece que se han detectado errores. El usuario se encuentra inactivo, comuniquese con el administrador.',
                    button: 'Entendido',
                });
            }
        }
    });
}

function LimpiarCampos(){
    document.getElementById('username').addEventListener('input', function () {
        document.getElementById('username-error').innerHTML = '';
    });
    
    document.getElementById('password').addEventListener('input', function () {
        document.getElementById('password-error').innerHTML = '';
    });
}

function ConfirmarCerrarSesion() {
    swal({
        icon: 'warning',
        text: '¿Estás seguro de cerrar sesión?',
        buttons: ['Cancelar', 'Sí, cerrar sesión']
    }).then((result) => {
        if (result) {
            CerrarSesion();
        }
    });
}

function CerrarSesion() {
    $.ajax({
        url: '../controlador/usuario/controlador_cerrar_session.php',
        type: 'POST',
        success: function () {
            location.reload();
        },
        error: function () {
            swal({
                icon: 'error',
                text: 'Error al cerrar sesión. Por favor, inténtalo de nuevo.',
                button: 'Entendido',
            });
        }
    });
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

function TraerDatosPerfil() {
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
            document.getElementById('usu_img_profile_options').src = "../vista/plantilla/assets/img/avatars/" + data[0][7];
            document.getElementById('txt_nombres_profile').value = data[0][9];
            document.getElementById('txt_apepat_profile').value = data[0][10];
            document.getElementById('txt_apemat_profile').value = data[0][11];
            $("#cbm_tdocumento_profile").selectpicker('val', data[0][13]);
            document.getElementById('txt_nro_profile').value = data[0][12];
            $("#cbm_sexo_profile").selectpicker('val', data[0][14]);
            document.getElementById('txt_telefono_profile').value = data[0][15];
            document.getElementById('txt_contraactualhidden_profile').value = data[0][2];
        }
    })
}