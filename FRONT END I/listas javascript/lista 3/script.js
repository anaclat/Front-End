// 1. Pessoa
// (a)
let pessoa = {
    nome: "Ana",
    idade: 19,
    cidade: "São José"
};
console.log(pessoa);

// (b)
let saudacao = `Olá, meu nome é ${pessoa.nome} e tenho ${pessoa.idade} anos`;
console.log(saudacao);

// (c)
pessoa.profissao = {
    cargo: "Desenvolvedora",
    salario: 15000,
    cargaHoraria: 40
};
delete pessoa.cidade;
console.log(pessoa);

// 2. Livro
// (a)
let livro = {
    titulo: "Dom Casmurro",
    ano: 1899,
    autor: {
        primeiroNome: "Machado",
        sobrenome: "Assis"
    }
};

// (b)
console.log(livro.autor.primeiroNome + " " + livro.autor.sobrenome);
console.log(livro.autor["primeiroNome"] + " " + livro.autor["sobrenome"]);

// (c)
livro.citacaoABNT = function() {
    return `(${this.autor.sobrenome}, ${this.ano})`;
};

// (d)
console.log(livro.citacaoABNT());

// 3. Animal
// (a)
let animal = {
    tipo: "mamífero",
    falar: function() {
        console.log("O animal faz um som");
    }
};

// (b)
let cachorro = Object.create(animal);

// (c)
cachorro.nome = "Rex";
cachorro.falar = function() {
    console.log(`O cachorro ${this.nome} late!!`);
};

// (d)
animal.falar();
cachorro.falar();

// 4. Filme
// (a)
let filme = {
    titulo: "O Poderoso Chefão",
    ano: 1972,
    duracao: {
        horas: 2,
        minutos: 55
    },
    generos: ["Crime", "Drama"],
    diretor: [
        { nome: "Francis", sobrenome: "Ford Coppola" }
    ]
};

// (b) e (c)
function analisarObjeto(obj) {
    let strings = [];
    let numeros = [];
    let arrays = [];
    let objetos = [];
    
    for (let propriedade in obj) {
        if (typeof obj[propriedade] === 'string') {
            strings.push(propriedade);
        } else if (typeof obj[propriedade] === 'number') {
            numeros.push(propriedade);
        } else if (Array.isArray(obj[propriedade])) {
            arrays.push(propriedade);
        } else if (typeof obj[propriedade] === 'object' && obj[propriedade] !== null) {
            objetos.push(propriedade);
        }
    }
    
    console.log("Propriedades com valores string:", strings);
    console.log("Propriedades com valores number:", numeros);
    console.log("Propriedades com valores array:", arrays);
    console.log("Propriedades com valores objeto:", objetos);
    
    console.log("\nContagem por tipo:");
    console.log("Strings:", strings.length);
    console.log("Números:", numeros.length);
    console.log("Arrays:", arrays.length);
    console.log("Objetos:", objetos.length);
}

// (d)
analisarObjeto(filme);

// 5. População autista 
function extrairValores(obj) {
    let resultado = {};
    
    // Acessa os resultados dentro do array principal
    if (obj && Array.isArray(obj) && obj.length > 0) {
        const primeiroItem = obj[0];
        
        // Acessa a série de dados
        if (primeiroItem.resultados && Array.isArray(primeiroItem.resultados)) {
            const resultados = primeiroItem.resultados[0];
            
            if (resultados.series && Array.isArray(resultados.series)) {
                // Itera sobre cada estado
                resultados.series.forEach(serie => {
                    const estado = serie.localidade.nome;
                    const percentual = serie.serie["2022"];
                    
                    if (estado && percentual) {
                        resultado[estado] = parseFloat(percentual);
                    }
                });
            }
        }
    }
    
    return resultado;
}


fetch('data.json')
    .then(res => res.json())
    .then(obj => {
        const resultado = extrairValores(obj);
        if (resultado) console.log(resultado);
    });

// Teste pra ver se funciona legal
const dadosTeste = [
  {
    "id": "13408",
    "variavel": "Percentual da população residente diagnosticada com autismo no total da população residente",
    "unidade": "%",
    "resultados": [
      {
        "classificacoes": [
          {
            "id": "86",
            "nome": "Cor ou raça",
            "categoria": {
              "95251": "Total"
            }
          }
        ],
        "series": [
          {
            "localidade": {
              "id": "11",
              "nivel": {
                "id": "N3",
                "nome": "Unidade da Federação"
              },
              "nome": "Rondônia"
            },
            "serie": {
              "2022": "1.3"
            }
          },
          {
            "localidade": {
              "id": "12",
              "nivel": {
                "id": "N3",
                "nome": "Unidade da Federação"
              },
              "nome": "Acre"
            },
            "serie": {
              "2022": "1.6"
            }
          }
        ]
      }
    ]
  }
];

console.log("\nTeste da função extrairValores:");
console.log(extrairValores(dadosTeste));