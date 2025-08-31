function TraerDatos() {
    TraerWidgets();
    TraerGraficoVentas();
    TraerGraficoIngresos();
}

function TraerWidgets() {
    let fechainicio = document.getElementById('txt_fechainicio').value;
    let fechafin = document.getElementById('txt_fechafin').value;

    if(fechainicio > fechafin){
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. La fecha de inicio debe ser menor a la fecha de fin.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/dashboard/controlador_traerdatos_widgets.php',
        type: 'POST',
        data: {
            fechainicio: fechainicio,
            fechafin: fechafin
        }
    }).done(function (resp) {
        let cadena = '';
        let respData = JSON.parse(resp);
        if (resp.length > 0) {
            cadena += '<div class="col-lg-3 col-md-12 col-12 mb-4">' +
                '<div class="card">' +
                '<div class="card-body">' +
                '<div class="d-flex w-100 flex-wrap align-items-center justify-content-between gap-2">' +
                '<div class="me-2">' +
                '<span class="fw-semibold d-block mb-1">TOTAL DE VENTAS</span>' +
                '<h2 class="card-title mb-2">$' + respData.data[0].suma_venta_total + '</h2>' +
                '</div>' +
                '<div class="avatar flex-shrink-0" style="width: 60px; height: 60px;">' +
                '<span class="avatar-initial rounded bg-label-primary fs-3"><i class="bx bx-dollar"></i></span>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '<div class="col-lg-3 col-md-12 col-12 mb-4">' +
                '<div class="card">' +
                '<div class="card-body">' +
                '<div class="d-flex w-100 flex-wrap align-items-center justify-content-between gap-2">' +
                '<div class="me-2">' +
                '<span class="fw-semibold d-block mb-1">TOTAL DE INGRESOS</span>' +
                '<h2 class="card-title mb-2">$' + respData.data[0].suma_ingreso_total + '</h2>' +
                '</div>' +
                '<div class="avatar flex-shrink-0" style="width: 60px; height: 60px;">' +
                '<span class="avatar-initial rounded bg-label-primary fs-3"><i class="bx bx-wallet"></i></span>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '<div class="col-lg-3 col-md-12 col-12 mb-4">' +
                '<div class="card">' +
                '<div class="card-body">' +
                '<div class="d-flex w-100 flex-wrap align-items-center justify-content-between gap-2">' +
                '<div class="me-2">' +
                '<span class="fw-semibold d-block mb-1">VENTAS REALIZADAS</span>' +
                '<h2 class="card-title mb-2">' + respData.data[0].ventas_realizadas + '</h2>' +
                '</div>' +
                '<div class="avatar flex-shrink-0" style="width: 60px; height: 60px;">' +
                '<span class="avatar-initial rounded bg-label-primary fs-3"><i class="bx bx-dollar"></i></span>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '<div class="col-lg-3 col-md-12 col-12 mb-4">' +
                '<div class="card">' +
                '<div class="card-body">' +
                '<div class="d-flex w-100 flex-wrap align-items-center justify-content-between gap-2">' +
                '<div class="me-2">' +
                '<span class="fw-semibold d-block mb-1">INGRESOS REALIZADOS</span>' +
                '<h2 class="card-title mb-2">' + respData.data[0].ingresos_realizados + '</h2>' +
                '</div>' +
                '<div class="avatar flex-shrink-0" style="width: 60px; height: 60px;">' +
                '<span class="avatar-initial rounded bg-label-primary fs-3"><i class="bx bx-wallet"></i></span>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.getElementById('div_widgets').innerHTML = cadena;
        } else {
            cadena += '<div class="col-lg-3 col-md-12 col-12 mb-4">' +
                '<div class="card">' +
                '<div class="card-body">' +
                '<div class="d-flex w-100 flex-wrap align-items-center justify-content-between gap-2">' +
                '<div class="me-2">' +
                '<span class="fw-semibold d-block mb-1">TOTAL DE VENTAS</span>' +
                '<h2 class="card-title mb-2">$0.00</h2>' +
                '</div>' +
                '<div class="avatar flex-shrink-0" style="width: 75px; height: 75px;">' +
                '<span class="avatar-initial rounded bg-label-primary fs-3"><i class="bx bx-dollar"></i></span>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '<div class="col-lg-3 col-md-12 col-12 mb-4">' +
                '<div class="card">' +
                '<div class="card-body">' +
                '<div class="d-flex w-100 flex-wrap align-items-center justify-content-between gap-2">' +
                '<div class="me-2">' +
                '<span class="fw-semibold d-block mb-1">TOTAL DE INGRESOS</span>' +
                '<h2 class="card-title mb-2">$0.00</h2>' +
                '</div>' +
                '<div class="avatar flex-shrink-0" style="width: 75px; height: 75px;">' +
                '<span class="avatar-initial rounded bg-label-primary fs-3"><i class="bx bx-wallet"></i></span>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '<div class="col-lg-3 col-md-12 col-12 mb-4">' +
                '<div class="card">' +
                '<div class="card-body">' +
                '<div class="d-flex w-100 flex-wrap align-items-center justify-content-between gap-2">' +
                '<div class="me-2">' +
                '<span class="fw-semibold d-block mb-1">VENTAS REALIZADAS</span>' +
                '<h2 class="card-title mb-2">0</h2>' +
                '</div>' +
                '<div class="avatar flex-shrink-0" style="width: 75px; height: 75px;">' +
                '<span class="avatar-initial rounded bg-label-primary fs-3"><i class="bx bx-dollar"></i></span>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '<div class="col-lg-3 col-md-12 col-12 mb-4">' +
                '<div class="card">' +
                '<div class="card-body">' +
                '<div class="d-flex w-100 flex-wrap align-items-center justify-content-between gap-2">' +
                '<div class="me-2">' +
                '<span class="fw-semibold d-block mb-1">INGRESOS REALIZADOS</span>' +
                '<h2 class="card-title mb-2">0</h2>' +
                '</div>' +
                '<div class="avatar flex-shrink-0" style="width: 75px; height: 75px;">' +
                '<span class="avatar-initial rounded bg-label-primary fs-3"><i class="bx bx-wallet"></i></span>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.getElementById('div_widgets').innerHTML = cadena;
        }
    })
}

function TraerGraficoVentas() {
    let fechainicio = document.getElementById('txt_fechainicio').value;
    let fechafin = document.getElementById('txt_fechafin').value;

    if(fechainicio > fechafin){
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. La fecha de inicio debe ser menor a la fecha de fin.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/dashboard/controlador_traerdatosventas_grafico.php',
        type: 'POST',
        data: {
            fechainicio: fechainicio,
            fechafin: fechafin,
        }
    }).done(function (resp) {
        var respData = JSON.parse(resp);

        var colors = ['#696cff'];
        var seriesData, categories;

        if (respData.data && respData.data.length > 0) {
            seriesData = respData.data.map(item => item.total_cantidad);
            categories = respData.data.map(item => item.producto_nombre);
        } else {
            seriesData = ['No existen datos'];
            categories = ['No existen datos'];
        }

        var optionsventas = {
            series: [{
                data: seriesData
            }],
            chart: {
                height: 550,
                type: 'bar',
                events: {
                    click: function (chart, w, e) {
                    }
                }
            },
            colors: colors,
            plotOptions: {
                bar: {
                    columnWidth: '45%',
                    distributed: true,
                }
            },
            dataLabels: {
                enabled: true
            },
            legend: {
                show: false
            },
            xaxis: {
                categories: categories,
                labels: {
                    style: {
                        colors: colors,
                        fontSize: '12px'
                    }
                }
            }
        };
        document.querySelector("#chartventas").innerHTML = "";
        var chartventas = new ApexCharts(document.querySelector("#chartventas"), optionsventas);
        chartventas.render();
    });
}

function TraerGraficoIngresos() {
    let fechainicio = document.getElementById('txt_fechainicio').value;
    let fechafin = document.getElementById('txt_fechafin').value;

    if(fechainicio > fechafin){
        return swal({
            icon: 'error',
            text: 'Lo sentimos, parece que se han detectado errores. La fecha de inicio debe ser menor a la fecha de fin.',
            button: 'Entendido',
        });
    }

    $.ajax({
        url: '../controlador/dashboard/controlador_traerdatosingresos_grafico.php',
        type: 'POST',
        data: {
            fechainicio: fechainicio,
            fechafin: fechafin,
        }
    }).done(function (resp) {
        var respData = JSON.parse(resp);

        var colors = ['#696cff'];
        var seriesData, categories;

        if (respData.data && respData.data.length > 0) {
            seriesData = respData.data.map(item => item.total_cantidad);
            categories = respData.data.map(item => item.producto_nombre);
        } else {
            seriesData = ['No existen datos'];
            categories = ['No existen datos'];
        }

        var optionsIngresos = {
            series: [{
                data: seriesData
            }],
            chart: {
                height: 550,
                type: 'bar',
                events: {
                    click: function (chart, w, e) {
                    }
                }
            },
            colors: colors,
            plotOptions: {
                bar: {
                    columnWidth: '45%',
                    distributed: true,
                }
            },
            dataLabels: {
                enabled: true
            },
            legend: {
                show: false
            },
            xaxis: {
                categories: categories,
                labels: {
                    style: {
                        colors: colors,
                        fontSize: '12px'
                    }
                }
            }
        };
        document.querySelector("#chartingresos").innerHTML = "";
        var chartIngresos = new ApexCharts(document.querySelector("#chartingresos"), optionsIngresos);
        chartIngresos.render();
    });
}
