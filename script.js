/**
 * EJERCICIO 1: Simulador de Transferencia de Calor
 * Ecuación: T = Ts + (T0 - Ts) * e^(-k * t)
 */
 function calcularCalor() {
    // Captura de datos mediante document.getElementById()
    const t0 = parseFloat(document.getElementById('t0').value);
    const ts = parseFloat(document.getElementById('ts').value);
    const k = parseFloat(document.getElementById('k').value);
    const t = parseFloat(document.getElementById('t-time').value);
    const contenedorResultado = document.getElementById('resultado-calor');

    // Validaciones de datos de entrada
    if (isNaN(t0) || isNaN(ts) || isNaN(k) || isNaN(t)) {
        contenedorResultado.innerHTML = "⚠️ Por favor, complete todos los campos con números válidos.";
        return;
    }
    if (k < 0 || t < 0) {
        contenedorResultado.innerHTML = "⚠️ La constante k y el tiempo t no pueden ser negativos.";
        return;
    }

    // Procesamiento matemático usando Math.exp y redondeo a entero con Math.round
    const resultadoExponencial = Math.exp(-k * t);
    const temperaturaFinal = ts + (t0 - ts) * resultadoExponencial;
    const resultadoRedondeado = Math.round(temperaturaFinal);

    // Renderizado dinámico en la interfaz
    contenedorResultado.innerHTML = `Temperatura Final: <strong>${resultadoRedondeado} °F</strong>`;
}


/**
 * EJERCICIO 2: Calculador de Combinaciones Complejas (Caso Sorteo Powerball)
 */

/**
 * Función obligatoria propia para el cálculo del factorial de manera iterativa
 * @param {number} num 
 * @returns {number} factorial
 */
function calcularFactorial(num) {
    if (num < 0) return 0;
    let resultado = 1;
    for (let i = 2; i <= num; i++) {
        resultado *= i;
    }
    return resultado;
}

/**
 * Aplica la fórmula estándar de combinaciones C(n, r) = n! / (r! * (n - r)!)
 */
function obtenerCombinaciones(n, r) {
    if (r > n) return 0; // Validación de control lógico fundamental
    return calcularFactorial(n) / (calcularFactorial(r) * calcularFactorial(n - r));
}

function calcularCombinacionesSorteo() {
    // Captura de datos de los dos grupos desde el DOM
    const n1 = parseInt(document.getElementById('n1').value);
    const r1 = parseInt(document.getElementById('r1').value);
    const n2 = parseInt(document.getElementById('n2').value);
    const r2 = parseInt(document.getElementById('r2').value);
    const contenedorResultado = document.getElementById('resultado-combinaciones');

    // Validaciones nativas y lógicas
    if (isNaN(n1) || isNaN(r1) || isNaN(n2) || isNaN(r2)) {
        contenedorResultado.innerHTML = "⚠️ Por favor, introduzca valores numéricos válidos.";
        return;
    }
    if (n1 < 0 || r1 < 0 || n2 < 0 || r2 < 0) {
        contenedorResultado.innerHTML = "⚠️ Los valores de n y r no pueden ser negativos.";
        return;
    }
    if (r1 > n1) {
        contenedorResultado.innerHTML = "⚠️ Error en Grupo 1: 'r' no puede ser mayor que 'n'.";
        return;
    }
    if (r2 > n2) {
        contenedorResultado.innerHTML = "⚠️ Error en Grupo 2: 'r' no puede ser mayor que 'n'.";
        return;
    }

    // Cálculos de combinaciones para cada grupo
    const combinacionesGrupo1 = obtenerCombinaciones(n1, r1);
    const combinacionesGrupo2 = obtenerCombinaciones(n2, r2);

    // Producto total de combinaciones de ambos grupos independientes
    const totalCombinaciones = combinacionesGrupo1 * combinacionesGrupo2;

    // Formatear el número con separadores de miles para una visualización prolija
    const formateado = totalCombinaciones.toLocaleString('es-ES');

    // Desplegar el resultado formateado dinámicamente
    contenedorResultado.innerHTML = `Total de Combinaciones Posibles: <br><strong>${formateado}</strong>`;
}