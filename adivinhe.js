alert(`Olá bem vindo ao jogo de adivinhação`)
alert(`as regras são o seguinte: você tera 2 vidas para acertar 1 numero de 1 a 10`)
alert(`pronto?`)
let escrevaAqui = Number(prompt(`Escreva aqui o numero desejado`))

for(let tentativas = 2;tentativas >0;tentativas = tentativas -1){

if(escrevaAqui ==5){
    alert(`você acertou`)
    tentativas = 0
}else{
    alert(`você errou`)
}

if(tentativas == 1) {
    alert(`você perdeu`)
} else{
    escrevaAqui = Number(prompt(`Escreva aqui o numero desejado`))
    
}

}