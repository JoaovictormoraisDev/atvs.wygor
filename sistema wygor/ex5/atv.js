const sync = require('prompt-sync')();

let tabuada = parseInt(sync('Digite um número de 0 a 9 para ver a tabuada: '));

while (isNaN(tabuada) || tabuada < 0 || tabuada > 9) {
    console.log('Número inválido! Por favor, digite um número entre 0 e 9.');
    tabuada = parseInt(sync('Digite um número de 0 a 9 para ver a tabuada: '));
}

for (let i = 1; i <= 10; i++) {
    console.log(`${tabuada} x ${i} = ${tabuada * i}`);
}
