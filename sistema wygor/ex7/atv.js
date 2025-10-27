const fs = require('fs');
const prompt = require('prompt-sync')();

let dados = JSON.parse(fs.readFileSync('dados.json', 'utf-8')||'[]');

const nome = prompt('digite um nome para cadastro: ');

dados.push(nome);

fs.writeFileSync("dados.json", JSON.stringify(dados, null, 2));

console.log('Nome adicionado com sucesso!');