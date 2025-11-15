// 1. Resposta: true, true, false, false

// 2. Imprime números
function imprimeNumeros(array) {
    array.forEach(numero => {
        console.log(numero);
    });
}

// 3. Quadrados
function quadrados(array) {
    return array.map(x => x * x);
}

// 4. Filtra pares
function filtraPares(array) {
    return array.filter(x => x % 2 === 0);
}

// 5. Encontra maior que cinco
function encontraMaiorQueCinco(array) {
    return array.find(x => x > 5);
}

// 6. Índice maior que cinco
function indiceMaiorQueCinco(array) {
    return array.findIndex(x => x > 5);
}

// 7. Concatena arrays
function concatenaArrays(array1, array2) {
    return array1.concat(array2);
}

// 8. Extrai subarray
function extraiSubArray(array, inicio, fim) {
    return array.slice(inicio, fim);
}

// 9. Ordena números (crescente)
function ordenaNumeros(array) {
    return array.slice().sort((a, b) => a - b);
}

// 10. Processa números
function processaNumeros(array) {
    return array
        .filter(x => x >= 5)           // Remove números menores que 5
        .map(x => x * x)               // Calcula o quadrado
        .sort((a, b) => b - a);        // Ordena em ordem decrescente
}

// 11. Analisa array
function analisaArray(array) {
    // 1. Remove números negativos
    let semNegativos = array.filter(x => x >= 0);
    
    // 2. Encontra índice do primeiro número maior que 10
    let indiceMaiorQueDez = semNegativos.findIndex(x => x > 10);
    
    // 3. Extrai subarray com os 3 primeiros elementos
    let subArray = semNegativos.slice(0, 3);
    
    // 4. Concatena com [99, 100]
    let concatenado = subArray.concat([99, 100]);
    
    // 5. Ordena em ordem crescente
    let ordenado = concatenado.sort((a, b) => a - b);
    
    return ordenado;
}