const assert = require('node:assert/strict');
const { inspect } = require('node:util');
const { calcularSM2 } = require('./utils/sm2');

const pruebas = [
    {
        id: 'TC1',
        nombre: 'Calidad inferior al rango',
        input: [0, 0, 1, 2.5],
        error: true
    },
    {
        id: 'TC2',
        nombre: 'Calidad superior al rango',
        input: [4, 0, 1, 2.5],
        error: true
    },
    {
        id: 'TC3',
        nombre: 'Respuesta dificil - factor minimo',
        input: [1, 2, 6, 1.5],
        esperado: {
            intervalo: 1,
            repeticiones: 0,
            factorFacilidad: 1.3
        }
    },
    {
        id: 'TC4',
        nombre: 'Respuesta dificil - sin limite',
        input: [1, 2, 6, 2.5],
        esperado: {
            intervalo: 1,
            repeticiones: 0,
            factorFacilidad: 1.96
        }
    },
    {
        id: 'TC5',
        nombre: 'Primer repaso exitoso',
        input: [2, 0, 1, 1.0],
        esperado: {
            intervalo: 1,
            repeticiones: 1,
            factorFacilidad: 1.3
        }
    },
    {
        id: 'TC6',
        nombre: 'Segundo repaso exitoso',
        input: [2, 1, 1, 1.0],
        esperado: {
            intervalo: 6,
            repeticiones: 2,
            factorFacilidad: 1.3
        }
    },
    {
        id: 'TC7',
        nombre: 'Tercer repaso exitoso',
        input: [2, 2, 8, 1.0],
        esperado: {
            intervalo: 8,
            repeticiones: 3,
            factorFacilidad: 1.3
        }
    },
    {
        id: 'TC8',
        nombre: 'Respuesta perfecta',
        input: [3, 0, 1, 1.0],
        esperado: {
            intervalo: 1,
            repeticiones: 1,
            factorFacilidad: 1.3
        }
    },
    {
        id: 'TC9',
        nombre: 'Rechazar calificacion decimal',
        input: [2.5, 0, 1, 2.5],
        error: true
    }
];

let aprobadas = 0;
let fallidas = 0;

console.log('\n==============================================');
console.log(' SMARTLEARN - PRUEBAS DE RUTA BASICA');
console.log(' Funcion: calcularSM2()');
console.log('==============================================\n');

for (const prueba of pruebas) {
    let resultado;

    try {
        resultado = calcularSM2(...prueba.input);

        if (prueba.error) {
            console.log(`FAIL: ${prueba.id} - ${prueba.nombre}`);
            console.log(` Entrada: ${inspect(prueba.input)}`);
            console.log(' Esperado: Error de validacion');
            console.log(` Obtenido: ${inspect(resultado)}`);
            fallidas++;
            continue;
        }

        assert.deepStrictEqual(resultado, prueba.esperado);

        console.log(`PASS: ${prueba.id} - ${prueba.nombre}`);
        console.log(` Entrada: ${inspect(prueba.input)}`);
        console.log(` Resultado: ${inspect(resultado)}`);
        aprobadas++;

    } catch (error) {
        if (prueba.error && /calidad/i.test(error.message)) {
            console.log(`PASS: ${prueba.id} - ${prueba.nombre}`);
            console.log(' Resultado: Error de validacion detectado');
            aprobadas++;
        } else {
            console.log(`FAIL: ${prueba.id} - ${prueba.nombre}`);
            console.log(` Motivo: ${error.message}`);
            fallidas++;
        }
    }

    console.log('----------------------------------------------');
}

console.log('\n=============== RESUMEN FINAL ===============');
console.log(`Total de pruebas: ${pruebas.length}`);
console.log(`Aprobadas (PASS): ${aprobadas}`);
console.log(`Fallidas (FAIL): ${fallidas}`);
console.log(
    `Porcentaje de aprobacion: ${(aprobadas / pruebas.length * 100).toFixed(2)}%`
);
console.log('==============================================\n');
