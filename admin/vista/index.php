<?php
session_start();

if (!isset($_SESSION['S_IDUSUARIO'])) {
  header('Location: fabrica_pilotos');
}
?>

<!DOCTYPE html>
<html lang="es" class="light-style layout-menu-fixed" dir="ltr" data-theme="theme-default" data-assets-path="plantilla/assets/" data-template="vertical-menu-template-free">

<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no, minimum-scale=1.0, maximum-scale=1.0" />

  <title>Fabrica de Pilotos</title>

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

  <link rel="stylesheet" href="plantilla/assets/vendor/libs/apex-charts/apex-charts.css" />

  <link href="https://cdn.datatables.net/v/bs5/dt-1.13.8/b-2.4.2/b-html5-2.4.2/r-2.5.0/datatables.min.css" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-select@1.14.0-beta3/dist/css/bootstrap-select.min.css">

  <!-- Page CSS -->

  <!-- Helpers -->
  <script src="plantilla/assets/vendor/js/helpers.js"></script>

  <!--! Template customizer & Theme config files MUST be included after core stylesheets and helpers.js in the <head> section -->
  <!--? Config:  Mandatory theme config file contain global vars & default theme options, Set your preferred theme option in this file.  -->
  <script src="plantilla/assets/js/config.js"></script>
</head>

<body>
  <!-- Layout wrapper -->
  <div class="layout-wrapper layout-content-navbar">
    <div class="layout-container">
      <!-- Menu -->

      <aside id="layout-menu" class="layout-menu menu-vertical menu bg-menu-theme">
        <div class="app-brand demo d-flex justify-content-center my-3 ">
          <a href="index" class="app-brand-link">
            <img src="plantilla/assets/img/icons/logos/logo_100px.png" class="img-fluid rounded-circle" alt="logo" width="75px">
            <!-- <span class="app-brand-text demo menu-text fw-bolder ms-2">Fabrica de Pilotos</span> -->
          </a>
          <a href="javascript:void(0)" class="layout-menu-toggle menu-link text-large ms-auto d-block d-xl-none">
            <i class="bx bx-chevron-left bx-sm align-middle"></i>
          </a>
        </div>

        <div class="menu-inner-shadow"></div>

        <ul class="menu-inner py-1">
          <?php if ($_SESSION['S_ROL'] == "1") { ?>
            <!-- Inicio -->
            <li class="menu-item active">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','dashboard/dashboard.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-home-circle"></i>
                <div data-i18n="Inicio">Inicio</div>
              </a>
            </li>

            <li class="menu-header small text-uppercase">
              <span class="menu-header-text">Administrador</span>
            </li>

            <!-- Cliente -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','cliente/vista_mantenimiento_cliente.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-user-voice"></i>
                <div data-i18n="Producto">Clientes</div>
              </a>
            </li>

            <!-- Proveedor -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','proveedor/vista_mantenimiento_proveedor.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-car"></i>
                <div data-i18n="Producto">Proveedores</div>
              </a>
            </li>

            <!-- Unidad Medida -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','unidadmedida/vista_mantenimiento_unidadmedida.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-cylinder"></i>
                <div data-i18n="Unidad Medida">Unidad de Medida</div>
              </a>
            </li>

            <!-- Categoria -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','categoria/vista_mantenimiento_categoria.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-category"></i>
                <div data-i18n="Categor&#237;a">Categor&#237;as</div>
              </a>
            </li>

            <!-- Producto -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','producto/vista_mantenimiento_producto.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-box"></i>
                <div data-i18n="Producto">Productos</div>
              </a>
            </li>

            <!-- Ingresos -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','ingreso/vista_mantenimiento_ingreso.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-credit-card-alt"></i>
                <div data-i18n="Ingreso">Ingresos</div>
              </a>
            </li>

            <!-- Ventas -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','venta/vista_mantenimiento_venta.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-dollar"></i>
                <div data-i18n="Venta">Ventas</div>
              </a>
            </li>

            <!-- Proforma -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','proforma/vista_mantenimiento_proforma.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-purchase-tag-alt"></i>
                <div data-i18n="Proforma">Proforma</div>
              </a>
            </li>

            <!-- Tickets de pedidos -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','ticketpedido/vista_mantenimiento_ticketpedido.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-package"></i>
                <div data-i18n="Ticket">Tickets de pedidos </div>
              </a>
            </li>

            <!-- Reportes -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','reporte/vista_mantenimiento_reporte.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-file"></i>
                <div data-i18n="Ticket">Reportes </div>
              </a>
            </li>

            <li class="menu-header small text-uppercase">
              <span class="menu-header-text">Control de acceso</span>
            </li>

            <!-- Rol -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','rol/vista_mantenimiento_rol.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-user-pin"></i>
                <div data-i18n="Rol">Roles</div>
              </a>
            </li>

            <!-- Persona -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','persona/vista_mantenimiento_persona.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-face"></i>
                <div data-i18n="Persona">Personas</div>
              </a>
            </li>

            <!-- Usuario -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','usuario/vista_mantenimiento_usuario.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-user"></i>
                <div data-i18n="Usuario">Usuarios</div>
              </a>
            </li>
          <?php
          }
          ?>
          <?php if ($_SESSION['S_ROL'] == "2") { ?>
            <!-- Inicio -->
            <li class="menu-item active">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','dashboard/dashboard.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-home-circle"></i>
                <div data-i18n="Inicio">Inicio</div>
              </a>
            </li>

            <li class="menu-header small text-uppercase">
              <span class="menu-header-text">Jefe de almac&#233;n</span>
            </li>

            <!-- Proveedor -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','proveedor/vista_mantenimiento_proveedor.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-car"></i>
                <div data-i18n="Producto">Proveedores</div>
              </a>
            </li>

            <!-- Unidad Medida -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','unidadmedida/vista_mantenimiento_unidadmedida.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-cylinder"></i>
                <div data-i18n="Unidad Medida">Unidad de Medida</div>
              </a>
            </li>

            <!-- Categoria -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','categoria/vista_mantenimiento_categoria.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-category"></i>
                <div data-i18n="Categor&#237;a">Categor&#237;as</div>
              </a>
            </li>

            <!-- Producto -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','producto/vista_mantenimiento_producto.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-box"></i>
                <div data-i18n="Producto">Productos</div>
              </a>
            </li>

            <!-- Ingresos -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','ingreso/vista_mantenimiento_ingreso.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-box"></i>
                <div data-i18n="Producto">Ingresos</div>
              </a>
            </li>

            <!-- Tickets de pedidos -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','ticketpedido/vista_mantenimiento_ticketpedido.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-package"></i>
                <div data-i18n="Ticket">Tickets de pedidos </div>
              </a>
            </li>

            <!-- Reportes -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','reporte/vista_mantenimiento_reporte.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-file"></i>
                <div data-i18n="Ticket">Reportes </div>
              </a>
            </li>
          <?php
          }
          ?>
          <?php if ($_SESSION['S_ROL'] == "3") { ?>
            <!-- Inicio -->
            <li class="menu-item active">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','dashboard/dashboard.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-home-circle"></i>
                <div data-i18n="Inicio">Inicio</div>
              </a>
            </li>

            <li class="menu-header small text-uppercase">
              <span class="menu-header-text">Cajero</span>
            </li>

            <!-- Ingresos -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','ingreso/vista_mantenimiento_ingreso.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-box"></i>
                <div data-i18n="Producto">Ingresos</div>
              </a>
            </li>

            <!-- Ventas -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','venta/vista_mantenimiento_venta.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-box"></i>
                <div data-i18n="Producto">Ventas</div>
              </a>
            </li>

            <!-- Tickets de pedidos -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','ticketpedido/vista_mantenimiento_ticketpedido.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-package"></i>
                <div data-i18n="Ticket">Tickets de pedidos </div>
              </a>
            </li>

            <!-- Reportes -->
            <li class="menu-item">
              <a href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','reporte/vista_mantenimiento_reporte.php')" class="menu-link">
                <i class="menu-icon tf-icons bx bx-file"></i>
                <div data-i18n="Ticket">Reportes </div>
              </a>
            </li>
          <?php
          }
          ?>
        </ul>
      </aside>
      <!-- / Menu -->

      <!-- Layout container -->
      <div class="layout-page">
        <!-- Navbar -->

        <nav class="layout-navbar container-fluid navbar navbar-expand-xl navbar-detached align-items-center bg-navbar-theme" id="layout-navbar">
          <div class="layout-menu-toggle navbar-nav align-items-xl-center me-3 me-xl-0 d-xl-none">
            <a class="nav-item nav-link px-0 me-xl-4" href="javascript:void(0)">
              <i class="bx bx-menu bx-sm"></i>
            </a>
          </div>

          <div class="navbar-nav-right d-flex align-items-center" id="navbar-collapse">
            <ul class="navbar-nav flex-row align-items-center ms-auto">
              <!-- User -->
              <li class="nav-item navbar-dropdown dropdown-user dropdown">
                <a class="nav-link dropdown-toggle hide-arrow" href="javascript:void(0);" data-bs-toggle="dropdown">
                  <div class="avatar avatar-online">
                    <img alt class="w-px-40 h-auto rounded-circle" id="usu_img_nav" />
                  </div>
                </a>
                <ul class="dropdown-menu dropdown-menu-end">
                  <li>
                    <a class="dropdown-item" href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','usuario/vista_profile.php');">
                      <div class="d-flex">
                        <div class="flex-shrink-0 me-3">
                          <div class="avatar avatar-online">
                            <img alt class="w-px-40 h-auto rounded-circle" id="usu_img_options" />
                          </div>
                        </div>
                        <div class="flex-grow-1">
                          <span class="fw-semibold d-block" id="usu_nav"></span>
                          <small class="text-muted" id="rol_nav"></small>
                        </div>
                      </div>
                    </a>
                  </li>
                  <li>
                    <div class="dropdown-divider"></div>
                  </li>
                  <li>
                    <a class="dropdown-item" href="javascript:void(0)" onclick="cargar_contenido('contenido_principal','usuario/vista_profile.php');">
                      <i class="bx bx-user me-2"></i>
                      <span class="align-middle">Mi Cuenta</span>
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" href="javascript:void(0);" onclick="ConfirmarCerrarSesion()">
                      <i class="bx bx-power-off me-2"></i>
                      <span class="align-middle">Cerrar sesi&#243;n</span>
                    </a>
                  </li>
                </ul>
              </li>
              <!--/ User -->
            </ul>
          </div>
        </nav>

        <!-- / Navbar -->
        <!-- $2y$10$x/aU6z8S1.RHe7NmLYZAee3ABosfAX.bnUV9cefPQIB55DjQYUdAu -->

        <!-- Content wrapper -->
        <div class="content-wrapper">
          <!-- Content -->

          <input type="text" value="<?php echo $_SESSION['S_IDUSUARIO']; ?>" id="txt_id_usuario" hidden>
          <input type="text" value="<?php echo $_SESSION['S_ROL']; ?>" id="txt_id_rol" hidden>

          <div class="container-fluid flex-grow-1 container-p-y">
            <div class="row">
              <!-- Contenido_principal -->
              <div id="contenido_principal">
              </div>
              <!-- /  Contenido_principal -->
            </div>
          </div>
          <!-- / Content -->

          <!-- Footer -->
          <footer class="content-footer footer bg-footer-theme">
            <div class="container-fluid d-flex flex-wrap justify-content-between py-2 flex-md-row flex-column">
              <div>
                ©
                <a href="javascript:void(0)" class="footer-text">
                  <script>
                    document.write(new Date().getFullYear());
                  </script> Fabrica de Pilotos. Todos los derechos reservados.
                </a>
              </div>
            </div>
          </footer>
          <!-- / Footer -->

          <div class="content-backdrop fade"></div>
        </div>
        <!-- Content wrapper -->
      </div>
      <!-- / Layout page -->
    </div>

    <!-- Overlay -->
    <div class="layout-overlay layout-menu-toggle"></div>
  </div>
  <!-- / Layout wrapper -->

  <!-- Core JS -->
  <!-- build:js assets/vendor/js/core.js -->
  <script src="plantilla/assets/vendor/libs/jquery/jquery.js"></script>
  <script src="plantilla/assets/vendor/libs/popper/popper.js"></script>
  <script src="plantilla/assets/vendor/js/bootstrap.js"></script>
  <script src="plantilla/assets/vendor/libs/perfect-scrollbar/perfect-scrollbar.js"></script>

  <script src="plantilla/assets/vendor/js/menu.js"></script>
  <!-- endbuild -->

  <!-- Vendors JS -->
  <script src="plantilla/assets/vendor/libs/apex-charts/apexcharts.js"></script>

  <!-- Main JS -->
  <script src="plantilla/assets/js/main.js"></script>

  <!-- Page JS -->
  <script src="plantilla/assets/js/dashboards-analytics.js"></script>
  <script src="plantilla/assets/js/ui-popover.js"></script>

  <!-- Place this tag in your head or just before your close body tag. -->
  <script async defer src="https://buttons.github.io/buttons.js"></script>

  <script src="https://unpkg.com/sweetalert/dist/sweetalert.min.js"></script>
  <script src="../js/console_session.js?rev=<?php echo time(); ?>"></script>
  <script src="https://cdn.datatables.net/v/bs5/dt-1.13.8/b-2.4.2/b-html5-2.4.2/r-2.5.0/datatables.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap-select@1.14.0-beta3/dist/js/bootstrap-select.min.js"></script>
  <script src="https://moment.github.io/luxon/global/luxon.min.js"></script>
  <!-- Contenido principal. -->
  <script>
    TraerDatosUsuario();

    function cargar_contenido(contenedor, contenido) {
      $(".menu-item").removeClass("active");
      $("#" + contenedor).load(contenido, function() {
        $("a[onclick*='" + contenido + "']").parent().addClass("active");
        $('[data-bs-toggle="tooltip"]').tooltip();
      });
    }

    var idioma_espanol = {
      select: {
        rows: "%d fila seleccionada"
      },
      "sProcessing": "Procesando...",
      "sLengthMenu": "Mostrar _MENU_ registros",
      "sZeroRecords": "No se encontraron resultados",
      "sEmptyTable": "Ningún dato disponible en esta tabla",
      "sInfo": "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
      "sInfoEmpty": "Mostrando registros del 0 al 0 de un total de 0 registros",
      "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
      "sInfoPostFix": "",
      "sSearch": "Buscar:",
      "sUrl": "",
      "sInfoThousands": ",",
      "sLoadingRecords": "Cargando...",
      "oPaginate": {
        "sFirst": "Primero",
        "sLast": "Último",
        "sNext": "Siguiente",
        "sPrevious": "Anterior"
      },
      "oAria": {
        "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
        "sSortDescending": ": Activar para ordenar la columna de manera descendente"
      }
    };

    function soloLetras(e) {
      key = e.keyCode || e.which;
      teclado = String.fromCharCode(key).toLowerCase();
      letras = "qwertyuiopasdfghjklñzxcvbnm ";
      especiales = "8-37-38-46-164";
      teclado_especial = false;
      for (var i in especiales) {
        if (key == especiales[i]) {
          teclado_especial = true;
          break;
        }
      }
      if (letras.indexOf(teclado) == -1 && !teclado_especial) {
        return false;
      }
    }

    function soloNumeros(e) {
      tecla = (document.all) ? e.keyCode : e.which;
      if (tecla == 8) {
        return true;
      }
      patron = /[0-9]/;
      tecla_final = String.fromCharCode(tecla);
      return patron.test(tecla_final);
    }

    function soloDecimales(e) {
      tecla = (document.all) ? e.keyCode : e.which;
      if (tecla == 8) {
        return true;
      }
      patron = /[0-9\.]/;
      tecla_final = String.fromCharCode(tecla);
      if (!patron.test(tecla_final)) {
        return false;
      }
      if ((tecla_final === ',' || tecla_final === '.') && e.target.value.includes(tecla_final)) {
        return false;
      }
      return true;
    }
  </script>
  <script>
    document.addEventListener("DOMContentLoaded", function() {
      cargar_contenido('contenido_principal', 'dashboard/dashboard.php');
    });
  </script>
</body>

</html>