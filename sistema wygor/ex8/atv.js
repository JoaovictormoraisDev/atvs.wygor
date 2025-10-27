const { numeroAleatorio } = require('./random.js')

let  numero = undefined

for (let i = 0; i <= 10; i++){
let numero = numeroAleatorio(1,100);
console.log(`o numero escolhido foi: ${numero}`);
}
