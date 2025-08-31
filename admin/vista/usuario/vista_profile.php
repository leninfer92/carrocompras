<div class="row">
    <div class="col-xl-12">
        <div class="nav-align-top mb-4">
            <ul class="nav nav-pills mb-3" role="tablist">
                <li class="nav-item">
                    <button type="button" class="nav-link active" role="tab" data-bs-toggle="tab" data-bs-target="#navs-pills-top-home" aria-controls="navs-pills-top-home" aria-selected="true">
                        Cuenta
                    </button>
                </li>
                <li class="nav-item" hidden>
                    <button type="button" class="nav-link" role="tab" data-bs-toggle="tab" data-bs-target="#navs-pills-top-profile" aria-controls="navs-pills-top-profile" aria-selected="false">
                        Notificaciones
                    </button>
                </li>
                <li class="nav-item" hidden>
                    <button type="button" class="nav-link" role="tab" data-bs-toggle="tab" data-bs-target="#navs-pills-top-messages" aria-controls="navs-pills-top-messages" aria-selected="false">
                        Conexi&#243;n
                    </button>
                </li>
            </ul>
            <div class="tab-content">
                <div class="tab-pane fade show active" id="navs-pills-top-home" role="tabpanel">
                    <div class="col-md-12">
                        <div class="row" data-masonry='{"percentPosition": true }'>
                            <div class="col-md-6 col-lg-4 col-xl-4 order-0 mb-4">
                                <div class="card h-100" style="text-align: center;">
                                    <div class="card-body">
                                        <h4 class="card-title">Avatar</h4>
                                        <img class="img-fluid d-flex mx-auto my-4 rounded" alt="Card image cap" width="400px" id="usu_img_profile_options" />
                                        <div class="button-wrapper">
                                            <div class="input-group">
                                                <input type="file" class="form-control" id="imagen_editar_profile" aria-describedby="inputGroupFileAddon04" aria-label="Upload" accept="image/*">
                                                <button class="btn btn-outline-primary" type="button" id="inputGroupFileAddon04" onclick="Editar_Foto_Profile()">Actualizar</button>
                                            </div>
                                        </div>
                                        <br>
                                        <div class="alert alert-danger" style="margin-bottom: -5px;" role="alert" id="div_error_editar_img_profile">Solo imagenes con extensi&#243;n png, jpg, jpeg.</div>
                                        <p class="card-text text-light fw-semibold" hidden>Solo imagenes con extensi&#243;n png, jpg, jpeg.</p>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-12 col-lg-8">
                                <div class="card mb-4">
                                    <div class="card-body">
                                        <h4 class="card-title mb-4">Datos Personales</h4>
                                        <form id="formAccountSettings" method="POST" onsubmit="return false">
                                            <div class="row g-2">
                                                <div class="col-md-12 col-lg-4 mb-3">
                                                    <label for="emailBasic" class="form-label">Nombres</label>
                                                    <input type="text" id="txt_nombres_profile" class="form-control" placeholder="Ingrese su nombre" onkeypress="return soloLetras(event)" />
                                                </div>
                                                <div class="col-md-12 col-lg-4 mb-3">
                                                    <label for="dobBasic" class="form-label">Apellido Paterno</label>
                                                    <input type="text" id="txt_apepat_profile" class="form-control" placeholder="Ingrese su apellido" onkeypress="return soloLetras(event)" />
                                                </div>
                                                <div class="col-md-12 col-lg-4 mb-3">
                                                    <label for="dobBasic" class="form-label">Apellido Materno</label>
                                                    <input type="text" id="txt_apemat_profile" class="form-control" placeholder="Ingrese su apellido" onkeypress="return soloLetras(event)" />
                                                </div>
                                            </div>
                                            <div class="row g-2">
                                                <div class="col-md-12 col-lg-6 mb-3">
                                                    <label for="defaultSelect" class="form-label">Tipo de documento</label>
                                                    <select id="cbm_tdocumento_profile" class="select-search" data-live-search="true" data-width="100%">
                                                        <option value="CEDULA">CEDULA</option>
                                                        <option value="RUC">RUC</option>
                                                        <option value="PASAPORTE">PASAPORTE</option>
                                                    </select>
                                                </div>
                                                <div class="col-md-12 col-lg-6 mb-3">
                                                    <label for="dobBasic" class="form-label">N° de documento</label>
                                                    <input type="text" id="txt_nro_profile" class="form-control" placeholder="Ingrese su documento" onkeypress="return soloNumeros(event)" />
                                                </div>
                                            </div>
                                            <div class="row g-2">
                                                <div class="col-md-12 col-lg-6 mb-3">
                                                    <label for="defaultSelect" class="form-label">G&#233;nero</label>
                                                    <select id="cbm_sexo_profile" class="select-search" data-live-search="true" data-width="100%">
                                                        <option value="MASCULINO">MASCULINO</option>
                                                        <option value="FEMENINO">FEMENINO</option>
                                                    </select>
                                                </div>
                                                <div class="col-md-12 col-lg-6 mb-3">
                                                    <label for="dobBasic" class="form-label">Tel&#233;fono</label>
                                                    <input type="text" id="txt_telefono_profile" class="form-control" placeholder="Ingrese su tel&#233;fono" onkeypress="return soloNumeros(event)" />
                                                </div>
                                            </div>
                                            <div style="display: none;" class="alert alert-danger" role="alert" id="div_error_editar_profile"></div>
                                            <div class="mt-2">
                                                <button type="submit" class="btn btn-primary me-2" onclick="Editar_Profile();">Actualizar</button>
                                                <button type="reset" class="btn btn-outline-secondary">Limpiar campos</button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                                <div class="card mt-4">
                                    <div class="card">
                                        <div class="accordion-item card">
                                            <h2 class="accordion-header text-body d-flex justify-content-between" id="accordionIconOne">
                                                <button style="font-size: 18px;" type="button" class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#accordionIcon-1" aria-controls="accordionIcon-1">
                                                    Cambiar contrase&#241;a
                                                </button>
                                            </h2>
                                            <div style="margin-top: 8px;" id="accordionIcon-1" class="accordion-collapse collapse" data-bs-parent="#accordionIcon">
                                                <div style="margin-bottom: 10px;" class="accordion-body">
                                                    <form id="formAccountSettings" method="POST" onsubmit="return false">
                                                        <div class="row g-2">
                                                            <div class="col-md-12 col-lg-4 mb-3">
                                                                <label for="emailBasic" class="form-label">Contrase&#241;a actual</label>
                                                                <input type="password" id="txt_contraactual_profile" class="form-control" placeholder="Ingrese su contrase&#241;a actual" />
                                                                <input type="password" id="txt_contraactualhidden_profile" hidden>
                                                            </div>
                                                            <div class="col-md-12 col-lg-4 mb-3">
                                                                <label for="dobBasic" class="form-label">Nueva contrase&#241;a</label>
                                                                <input type="password" id="txt_contranueva_profile" class="form-control" placeholder="Ingrese su nueva contrase&#241;a" />
                                                            </div>
                                                            <div class="col-md-12 col-lg-4 mb-3">
                                                                <label for="dobBasic" class="form-label">Repetir contrase&#241;a</label>
                                                                <input type="password" id="txt_contrarepet_profile" class="form-control" placeholder="Repita su contrase&#241;a" />
                                                            </div>
                                                        </div>
                                                        <div style="display: none;" class="alert alert-danger" role="alert" id="div_error_editar_contraseña"></div>
                                                        <div class="mt-2">
                                                            <button type="button" class="btn btn-primary me-2" onclick="Editar_Contraseña();">Actualizar</button>
                                                            <button type="reset" class="btn btn-outline-secondary">Limpiar campos</button>
                                                        </div>
                                                    </form>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="tab-pane fade" id="navs-pills-top-profile" role="tabpanel">
                    <div class="row">
                        <div class="col-md-12">
                            <div class="card">
                                <!-- Notifications -->
                                <h5 class="card-header">Recent Devices</h5>
                                <div class="card-body">
                                    <span>We need permission from your browser to show notifications.
                                        <span class="notificationRequest"><strong>Request Permission</strong></span></span>
                                    <div class="error"></div>
                                </div>
                                <div class="table-responsive">
                                    <table class="table table-striped table-borderless border-bottom">
                                        <thead>
                                            <tr>
                                                <th class="text-nowrap">Type</th>
                                                <th class="text-nowrap text-center">✉️ Email</th>
                                                <th class="text-nowrap text-center">🖥 Browser</th>
                                                <th class="text-nowrap text-center">👩🏻‍💻 App</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td class="text-nowrap">New for you</td>
                                                <td>
                                                    <div class="form-check d-flex justify-content-center">
                                                        <input class="form-check-input" type="checkbox" id="defaultCheck1" checked />
                                                    </div>
                                                </td>
                                                <td>
                                                    <div class="form-check d-flex justify-content-center">
                                                        <input class="form-check-input" type="checkbox" id="defaultCheck2" checked />
                                                    </div>
                                                </td>
                                                <td>
                                                    <div class="form-check d-flex justify-content-center">
                                                        <input class="form-check-input" type="checkbox" id="defaultCheck3" checked />
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td class="text-nowrap">Account activity</td>
                                                <td>
                                                    <div class="form-check d-flex justify-content-center">
                                                        <input class="form-check-input" type="checkbox" id="defaultCheck4" checked />
                                                    </div>
                                                </td>
                                                <td>
                                                    <div class="form-check d-flex justify-content-center">
                                                        <input class="form-check-input" type="checkbox" id="defaultCheck5" checked />
                                                    </div>
                                                </td>
                                                <td>
                                                    <div class="form-check d-flex justify-content-center">
                                                        <input class="form-check-input" type="checkbox" id="defaultCheck6" checked />
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td class="text-nowrap">A new browser used to sign in</td>
                                                <td>
                                                    <div class="form-check d-flex justify-content-center">
                                                        <input class="form-check-input" type="checkbox" id="defaultCheck7" checked />
                                                    </div>
                                                </td>
                                                <td>
                                                    <div class="form-check d-flex justify-content-center">
                                                        <input class="form-check-input" type="checkbox" id="defaultCheck8" checked />
                                                    </div>
                                                </td>
                                                <td>
                                                    <div class="form-check d-flex justify-content-center">
                                                        <input class="form-check-input" type="checkbox" id="defaultCheck9" />
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td class="text-nowrap">A new device is linked</td>
                                                <td>
                                                    <div class="form-check d-flex justify-content-center">
                                                        <input class="form-check-input" type="checkbox" id="defaultCheck10" checked />
                                                    </div>
                                                </td>
                                                <td>
                                                    <div class="form-check d-flex justify-content-center">
                                                        <input class="form-check-input" type="checkbox" id="defaultCheck11" />
                                                    </div>
                                                </td>
                                                <td>
                                                    <div class="form-check d-flex justify-content-center">
                                                        <input class="form-check-input" type="checkbox" id="defaultCheck12" />
                                                    </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div class="card-body">
                                    <h6>When should we send you notifications?</h6>
                                    <form action="javascript:void(0);">
                                        <div class="row">
                                            <div class="col-sm-6">
                                                <select id="sendNotification" class="form-select" name="sendNotification">
                                                    <option selected>Only when I'm online</option>
                                                    <option>Anytime</option>
                                                </select>
                                            </div>
                                            <div class="mt-4">
                                                <button type="submit" class="btn btn-primary me-2">Save changes</button>
                                                <button type="reset" class="btn btn-outline-secondary">Discard</button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                                <!-- /Notifications -->
                            </div>
                        </div>
                    </div>
                </div>
                <div class="tab-pane fade" id="navs-pills-top-messages" role="tabpanel">
                    <div class="row">
                        <div class="col-md-12">
                            <div class="row">
                                <div class="col-md-6 col-12 mb-md-0 mb-4">
                                    <div class="card">
                                        <h5 class="card-header">Connected Accounts</h5>
                                        <div class="card-body">
                                            <p>Display content from your connected accounts on your site</p>
                                            <!-- Connections -->
                                            <div class="d-flex mb-3">
                                                <div class="flex-shrink-0">
                                                    <img src="plantilla/assets/img/icons/brands/google.png" alt="google" class="me-3" height="30" />
                                                </div>
                                                <div class="flex-grow-1 row">
                                                    <div class="col-9 mb-sm-0 mb-2">
                                                        <h6 class="mb-0">Google</h6>
                                                        <small class="text-muted">Calendar and contacts</small>
                                                    </div>
                                                    <div class="col-3 text-end">
                                                        <div class="form-check form-switch">
                                                            <input class="form-check-input float-end" type="checkbox" role="switch" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="d-flex mb-3">
                                                <div class="flex-shrink-0">
                                                    <img src="plantilla/assets/img/icons/brands/slack.png" alt="slack" class="me-3" height="30" />
                                                </div>
                                                <div class="flex-grow-1 row">
                                                    <div class="col-9 mb-sm-0 mb-2">
                                                        <h6 class="mb-0">Slack</h6>
                                                        <small class="text-muted">Communication</small>
                                                    </div>
                                                    <div class="col-3 text-end">
                                                        <div class="form-check form-switch">
                                                            <input class="form-check-input float-end" type="checkbox" role="switch" checked />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="d-flex mb-3">
                                                <div class="flex-shrink-0">
                                                    <img src="plantilla/assets/img/icons/brands/github.png" alt="github" class="me-3" height="30" />
                                                </div>
                                                <div class="flex-grow-1 row">
                                                    <div class="col-9 mb-sm-0 mb-2">
                                                        <h6 class="mb-0">Github</h6>
                                                        <small class="text-muted">Manage your Git repositories</small>
                                                    </div>
                                                    <div class="col-3 text-end">
                                                        <div class="form-check form-switch">
                                                            <input class="form-check-input float-end" type="checkbox" role="switch" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="d-flex mb-3">
                                                <div class="flex-shrink-0">
                                                    <img src="plantilla/assets/img/icons/brands/mailchimp.png" alt="mailchimp" class="me-3" height="30" />
                                                </div>
                                                <div class="flex-grow-1 row">
                                                    <div class="col-9 mb-sm-0 mb-2">
                                                        <h6 class="mb-0">Mailchimp</h6>
                                                        <small class="text-muted">Email marketing service</small>
                                                    </div>
                                                    <div class="col-3 text-end">
                                                        <div class="form-check form-switch">
                                                            <input class="form-check-input float-end" type="checkbox" role="switch" checked />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="d-flex">
                                                <div class="flex-shrink-0">
                                                    <img src="plantilla/assets/img/icons/brands/asana.png" alt="asana" class="me-3" height="30" />
                                                </div>
                                                <div class="flex-grow-1 row">
                                                    <div class="col-9 mb-sm-0 mb-2">
                                                        <h6 class="mb-0">Asana</h6>
                                                        <small class="text-muted">Communication</small>
                                                    </div>
                                                    <div class="col-3 text-end">
                                                        <div class="form-check form-switch">
                                                            <input class="form-check-input float-end" type="checkbox" role="switch" checked />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <!-- /Connections -->
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-6 col-12">
                                    <div class="card">
                                        <h5 class="card-header">Social Accounts</h5>
                                        <div class="card-body">
                                            <p>Display content from social accounts on your site</p>
                                            <!-- Social Accounts -->
                                            <div class="d-flex mb-3">
                                                <div class="flex-shrink-0">
                                                    <img src="plantilla/assets/img/icons/brands/facebook.png" alt="facebook" class="me-3" height="30" />
                                                </div>
                                                <div class="flex-grow-1 row">
                                                    <div class="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 class="mb-0">Facebook</h6>
                                                        <small class="text-muted">Not Connected</small>
                                                    </div>
                                                    <div class="col-4 col-sm-5 text-end">
                                                        <button type="button" class="btn btn-icon btn-outline-secondary">
                                                            <i class="bx bx-link-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="d-flex mb-3">
                                                <div class="flex-shrink-0">
                                                    <img src="plantilla/assets/img/icons/brands/twitter.png" alt="twitter" class="me-3" height="30" />
                                                </div>
                                                <div class="flex-grow-1 row">
                                                    <div class="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 class="mb-0">Twitter</h6>
                                                        <a href="https://twitter.com/Theme_Selection" target="_blank">@ThemeSelection</a>
                                                    </div>
                                                    <div class="col-4 col-sm-5 text-end">
                                                        <button type="button" class="btn btn-icon btn-outline-danger">
                                                            <i class="bx bx-trash-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="d-flex mb-3">
                                                <div class="flex-shrink-0">
                                                    <img src="plantilla/assets/img/icons/brands/instagram.png" alt="instagram" class="me-3" height="30" />
                                                </div>
                                                <div class="flex-grow-1 row">
                                                    <div class="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 class="mb-0">instagram</h6>
                                                        <a href="https://www.instagram.com/themeselection/" target="_blank">@ThemeSelection</a>
                                                    </div>
                                                    <div class="col-4 col-sm-5 text-end">
                                                        <button type="button" class="btn btn-icon btn-outline-danger">
                                                            <i class="bx bx-trash-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="d-flex mb-3">
                                                <div class="flex-shrink-0">
                                                    <img src="plantilla/assets/img/icons/brands/dribbble.png" alt="dribbble" class="me-3" height="30" />
                                                </div>
                                                <div class="flex-grow-1 row">
                                                    <div class="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 class="mb-0">Dribbble</h6>
                                                        <small class="text-muted">Not Connected</small>
                                                    </div>
                                                    <div class="col-4 col-sm-5 text-end">
                                                        <button type="button" class="btn btn-icon btn-outline-secondary">
                                                            <i class="bx bx-link-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="d-flex">
                                                <div class="flex-shrink-0">
                                                    <img src="plantilla/assets/img/icons/brands/behance.png" alt="behance" class="me-3" height="30" />
                                                </div>
                                                <div class="flex-grow-1 row">
                                                    <div class="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 class="mb-0">Behance</h6>
                                                        <small class="text-muted">Not Connected</small>
                                                    </div>
                                                    <div class="col-4 col-sm-5 text-end">
                                                        <button type="button" class="btn btn-icon btn-outline-secondary">
                                                            <i class="bx bx-link-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <!-- /Social Accounts -->
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<script src="../js/console_session.js?rev=<?php echo time(); ?>"></script>
<script src="../js/console_usuario.js?rev=<?php echo time(); ?>"></script>

<script>
    TraerDatosPerfil();
    $('#cbm_tdocumento_profile').selectpicker();
    $('#cbm_sexo_profile').selectpicker();
</script>

<script>
    $(document).ready(function() {
        Validar_Imagen_Editar_Profile();
    });
</script>