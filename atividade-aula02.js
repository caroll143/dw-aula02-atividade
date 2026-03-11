// =====================================
// 1) Tipos primitivos + typeof
// =====================================

console.log("\n== 1) Tipos primitivos ==");

let texto = "Olá";
let numero = 10;
let booleano = true;
let indefinido = undefined;
let nulo = null;
let grande = 12345678901234567890n;
let simbolo = Symbol("exemplo");

console.log(typeof texto); // string
console.log(typeof numero); // number
console.log(typeof booleano); // boolean
console.log(typeof indefinido); // undefined
console.log(typeof nulo); // object (bug histórico do JavaScript)
console.log(typeof grande); // bigint
console.log(typeof simbolo); // symbol


// =====================================
// 2) BigInt e Symbol
// =====================================

console.log("\n== 2) BigInt e Symbol ==");

let numeroGrande = 999999999999999999999999n;

console.log(numeroGrande); // 999999999999999999999999n
console.log(typeof numeroGrande); // bigint

let id1 = Symbol("id");
let id2 = Symbol("id");

console.log(id1 === id2); // false (cada Symbol é único)
console.log(typeof id1); // symbol


// =====================================
// 3) Operadores matemáticos, lógicos e comparação
// =====================================

console.log("\n== 3) Operadores ==");

// Matemáticos
console.log(10 + 5); // 15
console.log(10 * 2); // 20

// Lógicos
console.log(true && false); // false
console.log(true || false); // true

// Comparação
console.log(5 > 3); // true
console.log(5 == "5"); // true (converte tipo)
console.log(5 === "5"); // false (comparação estrita)


// =====================================
// 4) Concatenação e conversão dinâmica
// =====================================

console.log("\n== 4) Concatenação e conversão dinâmica ==");

console.log(2 + "2"); // "22"
console.log(2 + (+"2")); // 4

console.log("Olá " + "mundo"); // Olá mundo


// =====================================
// 5) Escopo léxico e blocos {}
// =====================================

console.log("\n== 5) Escopo léxico e blocos {} ==");

{
  let dentroBloco = "Estou dentro do bloco";
  console.log(dentroBloco); // Estou dentro do bloco
}

let fora = "Variável de fora";

{
  console.log(fora); // Variável de fora
}

if (true) {
  var vazou = "var permite acesso fora do bloco";
}

console.log(vazou); // var permite acesso fora do bloco


// =====================================
// 6) Shadowing com const
// =====================================

console.log("\n== 6) Shadowing com const ==");

const bloco = "valor original";

if (true) {

  console.log(bloco); // valor original

  {
    const bloco = "outro valor";
    console.log(bloco); // outro valor
  }

  console.log(bloco); // valor original
}


// =====================================
// 7) Imutabilidade
// =====================================

console.log("\n== 7) Imutabilidade ==");

let palavra = "javascript";

palavra.toUpperCase();

console.log(palavra); // javascript (não mudou)

palavra = palavra.toUpperCase();

console.log(palavra); // JAVASCRIPT


// =====================================
// 8) Assincronismo com setTimeout
// =====================================

console.log("\n== 8) Assincronismo com setTimeout ==");
console.log("setTimeout entra na fila do event loop e executa depois do código atual");

console.log("A");

setTimeout(() => {
  console.log("B"); // executa depois
}, 0);

console.log("C");
// Ordem real: A → C → B


console.log("\nExemplo com dois timeouts");

setTimeout(() => {
  console.log("Timeout 0ms"); // executa primeiro
}, 0);

setTimeout(() => {
  console.log("Timeout 100ms"); // executa depois
}, 100);

console.log("Fim do código principal");
// Ordem: Fim do código → Timeout 0ms → Timeout 100ms