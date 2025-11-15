// 1. Soma
function soma(array) {
    let total = 0;
    for (let i = 0; i < array.length; i++) {
        total += array[i];
    }
    return total;
}

// 2. Média
function media(array) {
    if (array.length === 0) return 0;
    return soma(array) / array.length;
}

// 3. Menor elemento
function menor(array) {
    if (array.length === 0) return undefined;
    let min = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i] < min) {
            min = array[i];
        }
    }
    return min;
}

// 4. Medalha de prata (segundo maior)
function medalhaDePrata(array) {
    if (array.length < 2) return undefined;
    
    let maior = array[0];
    let segundoMaior = array[1];
    
    if (segundoMaior > maior) {
        [maior, segundoMaior] = [segundoMaior, maior];
    }
    
    for (let i = 2; i < array.length; i++) {
        if (array[i] > maior) {
            segundoMaior = maior;
            maior = array[i];
        } else if (array[i] > segundoMaior && array[i] !== maior) {
            segundoMaior = array[i];
        }
    }
    
    return segundoMaior;
}

// 5. Filtro (apenas ímpares)
function filtro(array) {
    let resultado = [];
    for (let elemento of array) {
        if (elemento % 2 !== 0) {
            resultado.push(elemento);
        }
    }
    return resultado;
}

// 6. Inverso (ordem contrária)
function inverso(array) {
    let resultado = [];
    for (let i = array.length - 1; i >= 0; i--) {
        resultado.push(array[i]);
    }
    return resultado;
}

// 7. Histograma
function hist(array) {
    const bandas = [
        {min: 1, max: 20, count: 0, label: "[01, 20]"},
        {min: 21, max: 40, count: 0, label: "[21, 40]"},
        {min: 41, max: 60, count: 0, label: "[41, 60]"},
        {min: 61, max: 80, count: 0, label: "[61, 80]"},
        {min: 81, max: 100, count: 0, label: "[81, 100]"}
    ];
    
    // Contar elementos em cada banda
    for (let num of array) {
        for (let banda of bandas) {
            if (num >= banda.min && num <= banda.max) {
                banda.count++;
                break;
            }
        }
    }
    
    // Imprimir histograma
    for (let i = 0; i < bandas.length; i++) {
        let asteriscos = "";
        for (let j = 0; j < bandas[i].count; j++) {
            asteriscos += "* ";
        }
        console.log(`${i + 3} > ${bandas[i].label} : ${asteriscos}`);
    }
}

// 8. Verificador
function verificador(arrayNomes) {
    const nome = prompt("Informe um nome para verificar:");
    for (let i = 0; i < arrayNomes.length; i++) {
        if (arrayNomes[i] === nome) {
            return true;
        }
    }
    return false;
}

// 9. Comparador
function comparador(array1, array2) {
    if (array1.length !== array2.length) {
        return false;
    }
    
    for (let i = 0; i < array1.length; i++) {
        if (array1[i] !== array2[i]) {
            return false;
        }
    }
    
    return true;
}

// 10. Removedor
function removedor(array, indice) {
    let resultado = [];
    for (let i = 0; i < array.length; i++) {
        if (i !== indice) {
            resultado.push(array[i]);
        }
    }
    return resultado;
}

// 11. Palíndromo
function palindromo(array) {
    for (let i = 0; i < Math.floor(array.length / 2); i++) {
        if (array[i] !== array[array.length - 1 - i]) {
            return false;
        }
    }
    return true;
}

// 12. Intercalador
function intercalador(array1, array2) {
    let resultado = [];
    for (let i = 0; i < array1.length; i++) {
        resultado.push(array1[i]);
        resultado.push(array2[i]);
    }
    return resultado;
}

// 13. Compactador
function compactador(array) {
    if (array.length === 0) return [];
    
    let resultado = [array[0]];
    for (let i = 1; i < array.length; i++) {
        if (array[i] !== array[i - 1]) {
            resultado.push(array[i]);
        }
    }
    return resultado;
}