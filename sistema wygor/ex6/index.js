const prompt = require('prompt-sync')();
const fs = require('fs');
const nomes = JSON.parse(fs.readFileSync('nomes.json', 'utf-8')||'[]');


let nome = undefined;

nome = prompt ('digite um nome: ');
nomes.push(nome);
fs.writeFileSync('nomes.json', JSON.stringify(nomes, null, 2));
console.log('Nomes cadastrados:');