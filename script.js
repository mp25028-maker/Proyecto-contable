// ======================================
// SISTEMA CONTABLE TIGO ERP
// Archivo: script.js
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Sistema Contable Tigo ERP iniciado");

    cargarFechaActual();

    actualizarIndicadores();

});

// ======================================
// FECHA ACTUAL
// ======================================

function cargarFechaActual() {

    const fecha = new Date();

    const opciones = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    const fechaTexto = fecha.toLocaleDateString('es-ES', opciones);

    console.log("Fecha actual:", fechaTexto);

}

// ======================================
// INDICADORES DASHBOARD
// ======================================

function actualizarIndicadores() {

    let ventas = 125000;
    let compras = 72500;

    let utilidad = ventas - compras;

    console.log("Utilidad actual: $" + utilidad);

}

// ======================================
// FORMATO MONEDA
// ======================================

function formatoMoneda(valor) {

    return valor.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD'
    });

}

// ======================================
// ALERTAS DEL SISTEMA
// ======================================

function mostrarMensaje(mensaje) {

    alert(mensaje);

}

// ======================================
// VALIDACION PARTIDA DOBLE
// ======================================

function validarPartida(debe, haber) {

    if (debe === haber) {

        return true;

    } else {

        alert(
            "Error: La partida está descuadrada.\n\n" +
            "Debe = Haber"
        );

        return false;
    }

}

// ======================================
// LIBRO DIARIO
// ======================================

let libroDiario = [

    {
        fecha: "10/06/2026",
        cuenta: "Ingresos por Servicios",
        debe: 0,
        haber: 2500
    },

    {
        fecha: "11/06/2026",
        cuenta: "Compra Equipos",
        debe: 1200,
        haber: 0
    },

    {
        fecha: "13/06/2026",
        cuenta: "Venta Internet Hogar",
        debe: 0,
        haber: 5000
    }

];

// ======================================
// AGREGAR MOVIMIENTO
// ======================================

function agregarMovimiento(fecha, cuenta, debe, haber) {

    let movimiento = {

        fecha: fecha,
        cuenta: cuenta,
        debe: debe,
        haber: haber

    };

    libroDiario.push(movimiento);

    console.log("Movimiento agregado");

}

// ======================================
// MOSTRAR MOVIMIENTOS
// ======================================

function mostrarMovimientos() {

    console.table(libroDiario);

}

// ======================================
// CALCULO DE IVA
// ======================================

function calcularIVA(monto) {

    return monto * 0.13;

}

// ======================================
// TOTAL FACTURA
// ======================================

function calcularTotal(monto) {

    let iva = calcularIVA(monto);

    return monto + iva;

}

// ======================================
// LIBRO COMPRAS
// ======================================

let compras = [

    {
        proveedor: "Cisco",
        monto: 1500
    },

    {
        proveedor: "Huawei",
        monto: 3000
    }

];

// ======================================
// LIBRO VENTAS
// ======================================

let ventas = [

    {
        cliente: "Cliente Empresarial",
        monto: 2500
    },

    {
        cliente: "Cliente Residencial",
        monto: 1200
    }

];

// ======================================
// GENERAR REPORTE COMPRAS
// ======================================

function reporteCompras() {

    let total = 0;

    compras.forEach(compra => {

        total += compra.monto;

    });

    alert(
        "Total Compras: " +
        formatoMoneda(total)
    );

}

// ======================================
// GENERAR REPORTE VENTAS
// ======================================

function reporteVentas() {

    let total = 0;

    ventas.forEach(venta => {

        total += venta.monto;

    });

    alert(
        "Total Ventas: " +
        formatoMoneda(total)
    );

}

// ======================================
// UTILIDAD
// ======================================

function calcularUtilidad() {

    let totalVentas = 0;
    let totalCompras = 0;

    ventas.forEach(v => {

        totalVentas += v.monto;

    });

    compras.forEach(c => {

        totalCompras += c.monto;

    });

    return totalVentas - totalCompras;

}

// ======================================
// MOSTRAR UTILIDAD
// ======================================

function mostrarUtilidad() {

    alert(
        "Utilidad Actual: " +
        formatoMoneda(
            calcularUtilidad()
        )
    );

}

// ======================================
// CATALOGO DE CUENTAS
// ======================================

let catalogo = [

    {
        codigo: "1",
        nombre: "Activos"
    },

    {
        codigo: "2",
        nombre: "Pasivos"
    },

    {
        codigo: "3",
        nombre: "Patrimonio"
    },

    {
        codigo: "4",
        nombre: "Ingresos"
    },

    {
        codigo: "5",
        nombre: "Gastos"
    }

];

// ======================================
// MOSTRAR CATALOGO
// ======================================

function mostrarCatalogo() {

    console.table(catalogo);

}

// ======================================
// AGREGAR CUENTA
// ======================================

function agregarCuenta(codigo, nombre) {

    catalogo.push({

        codigo,
        nombre

    });

    alert(
        "Cuenta agregada correctamente"
    );

}

// ======================================
// BUSCAR CUENTA
// ======================================

function buscarCuenta(codigo) {

    return catalogo.find(
        cuenta => cuenta.codigo === codigo
    );

}

// ======================================
// LIBRO MAYOR
// ======================================

function generarLibroMayor() {

    let mayor = {};

    libroDiario.forEach(movimiento => {

        if (!mayor[movimiento.cuenta]) {

            mayor[movimiento.cuenta] = 0;

        }

        mayor[movimiento.cuenta] +=
            movimiento.debe -
            movimiento.haber;

    });

    console.table(mayor);

}

// ======================================
// BOTON REPORTES
// ======================================

function generarReportes() {

    reporteCompras();

    reporteVentas();

    mostrarUtilidad();

}

// ======================================
// SIMULACION
// ======================================

setTimeout(() => {

    console.log(
        "Sistema cargado correctamente"
    );

}, 1000);