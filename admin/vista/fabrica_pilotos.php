<?php
session_start();

if (isset($_SESSION['S_IDUSUARIO'])) {
  header('Location: index');
}
?>

<!DOCTYPE html>
<html lang="es" class="light-style customizer-hide" dir="ltr" data-theme="theme-default" data-assets-path="plantilla/assets/" data-template="vertical-menu-template-free">

<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no, minimum-scale=1.0, maximum-scale=1.0" />

  <title>Iniciar sesi&#243;n</title>

  <meta name="description" content="" />

  <!-- Favicon -->
  <link rel="icon" type="image/x-icon" href="plantilla/assets/img/icons/logos/icono_94px.png" />

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Public+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&display=swap" rel="stylesheet" />

  <!-- Icons. Uncomment required icon fonts -->
  <link rel="stylesheet" href="plantilla/assets/vendor/fonts/boxicons.css" />

  <!-- Core CSS -->
  <link rel="stylesheet" href="plantilla/assets/vendor/css/core.css" class="template-customizer-core-css" />
  <link rel="stylesheet" href="plantilla/assets/vendor/css/theme-default.css" class="template-customizer-theme-css" />
  <link rel="stylesheet" href="plantilla/assets/css/demo.css" />

  <!-- Vendors CSS -->
  <link rel="stylesheet" href="plantilla/assets/vendor/libs/perfect-scrollbar/perfect-scrollbar.css" />

  <!-- Page CSS -->
  <!-- Page -->
  <link rel="stylesheet" href="plantilla/assets/vendor/css/pages/page-auth.css" />
  <!-- Helpers -->
  <script src="plantilla/assets/vendor/js/helpers.js"></script>

  <!--! Template customizer & Theme config files MUST be included after core stylesheets and helpers.js in the <head> section -->
  <!--? Config:  Mandatory theme config file contain global vars & default theme options, Set your preferred theme option in this file.  -->
  <script src="plantilla/assets/js/config.js"></script>
</head>

<body>
  <!-- Content -->

  <div class="container-xxl">
    <div class="authentication-wrapper authentication-basic container-p-y">
      <div class="authentication-inner">
        <!-- Register -->
        <div class="card">
          <div class="card-body">
            <!-- Logo -->
            <div class="app-brand justify-content-center">
              <a href="javascript:void();" class="app-brand-link gap-2">
                <img style="margin-top: 20px;" src="plantilla/assets/img/icons/logos/logo_100px.png" class="img-fluid rounded-circle" alt="logo" width="110px">
              </a>
            </div>
            <!-- /Logo -->

            <form class="mb-3" method="POST">
              <div class="mb-3">
                <label for="email" class="form-label">Usuario</label>
                <input type="text" class="form-control" id="username" name="username" placeholder="Ingrese su usuario" autofocus />
                <div id="username-error" class="text-danger"></div>
              </div>
              <div class="mb-4 form-password-toggle">
                <div class="d-flex justify-content-between">
                  <label class="form-label" for="password">Contrase&#241;a</label>
                  <!-- <a href="auth-forgot-password-basic.html">
                    <small>Has olvidado tu contrase&#241;a?</small>
                  </a> -->
                </div>
                <div class="input-group input-group-merge">
                  <input type="password" id="password" class="form-control" name="password" placeholder="&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;" aria-describedby="password" />
                  <span class="input-group-text cursor-pointer"><i class="bx bx-hide"></i></span>
                </div>
                <div id="password-error" class="text-danger"></div>
              </div>
              <!-- <div class="mb-3">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="remember-me" />
                  <label class="form-check-label" for="remember-me"> Recu&#233;rdame </label>
                </div>
              </div> -->
              <div class="mb-3">
                <button class="btn btn-primary d-grid w-100" type="button" onclick="Verificar_Usuario()">INGRESAR</button>
              </div>
            </form>

            <!-- <p class="text-center">
              <span>Nuevo en nuestra plataforma?</span>
              <a href="auth-register-basic.html">
                <span>Crea una cuenta</span>
              </a>
            </p> -->
          </div>
        </div>
        <!-- /Register -->
      </div>
    </div>
  </div>

  <!-- / Content -->

  <!-- Core JS -->
  <!-- build:js assets/vendor/js/core.js -->
  <script src="plantilla/assets/vendor/libs/jquery/jquery.js"></script>
  <script src="plantilla/assets/vendor/libs/popper/popper.js"></script>
  <script src="plantilla/assets/vendor/js/bootstrap.js"></script>
  <script src="plantilla/assets/vendor/libs/perfect-scrollbar/perfect-scrollbar.js"></script>

  <script src="plantilla/assets/vendor/js/menu.js"></script>
  <!-- endbuild -->

  <!-- Vendors JS -->

  <!-- Main JS -->
  <script src="plantilla/assets/js/main.js"></script>

  <!-- Page JS -->

  <!-- Place this tag in your head or just before your close body tag. -->
  <script async defer src="https://buttons.github.io/buttons.js"></script>

  <script src="https://unpkg.com/sweetalert/dist/sweetalert.min.js"></script>

  <script src="../js/console_session.js"></script>
  <script>
    LimpiarCampos();
  </script>
</body>

</html>