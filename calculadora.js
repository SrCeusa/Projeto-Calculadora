'use strict'

const display = document.getElementById('display'); // estou declarando a tag display
const numeros = document.querySelectorAll('[id*=tecla]'); // aqui eu estou pegando todas os botoes que tem no id o nome "tecla" o * antes do = serve pra dizer que tem nao exatamente aquele palavra identica, mas possui aquela palavra no meio do id.
const operadores = document.querySelectorAll('[id*=operador]');

let novoNumero = true;
let operador;
let numeroAnterior;

const operacaoPendente = () => operador !== undefined;

const calcular = () => {
    if (operacaoPendente()) {
        const numeroAtual = parseFloat(display.textContent.replace(',','.')); // no caso do replace, vou estar trocando o sinal de virgula por ponto, pois o java script só consegue realizar operações com ponto, e nao com virgula.
        novoNumero = true;
        const resultado = eval (`${numeroAnterior}${operador}${numeroAtual}`);
        atualizarDisplay(resultado);

        // esses comandos acimas substituem todas essas linhas de código abaixo, porem tem que tomar bastante cuidado.

        // const numeroAtual = parseFloat(display.textContent);
        // novoNumero = true;
        // if (operador == '+'){
        //     atualizarDisplay(numeroAnterior + numeroAtual);
        // } else if (operador == '-') {
        //     atualizarDisplay(numeroAnterior - numeroAtual);
        // } else if (operador == '*') {
        //     atualizarDisplay(numeroAnterior * numeroAtual);
        // } else if (operador == '/') {
        //     atualizarDisplay(numeroAnterior / numeroAtual);
        // }
    } 
}

const atualizarDisplay = (texto) => {
    if (novoNumero){
        display.textContent = texto.toLocaleString('BR'); // comando "toLocaleString('BR')" vai trazer o sinal usado no brasil para o conteudo do texto, irá fazer uma substituição
        novoNumero = false;
    } else {
        display.textContent += texto.toLocaleString('BR');
    }

}

const inserirNumero = (evento) => atualizarDisplay(evento.target.textContent);

// const inserirNumero = (evento) => display.textContent = evento.target.textContent; >>> Nesse comando ele pega o conteudo da tecla que eu estou apertando e insere o conteudo no display, porem ele atualiza a cada clicke que eu dou.

numeros.forEach (numero => numero.addEventListener('click', inserirNumero)); // aqui eu estou pegando o evento click no mouse em cima do botao dos números

const selecionarOperador = (evento) => {
    if (!novoNumero) {
        calcular ();
        novoNumero = true;
        operador = evento.target.textContent;
        numeroAnterior = parseFloat(display.textContent.replace(',','.'));
        console.log (operador);
    }
}

operadores.forEach (operador => operador.addEventListener('click', selecionarOperador));

const ativarIgual = () => {
    calcular ();
    operador = undefined;
}
document.getElementById('igual').addEventListener('click', ativarIgual);

const limparDisplay = () => display.textContent = '';
document.getElementById('limparDisplay').addEventListener('click', limparDisplay);

const limparCalculo = () => {
    limparDisplay();
    operador = undefined;
    novoNumero = true;
    numeroAnterior = undefined;
}
document.getElementById('limparCalculo').addEventListener('click', limparCalculo);

const backspace = () => display.textContent = display.textContent.slice(0, -1);
document.getElementById('backspace').addEventListener('click', backspace);

const inverterSinal = () => {
    novoNumero = true;
    atualizarDisplay (display.textContent * -1);
}
document.getElementById('inverter').addEventListener('click', inverterSinal);

const existeDecimal = () => display.textContent.indexOf(',') !== -1;  // aqui ele precisa saber se existe uma virgula no conteudo do texto do display, caso ele ache ele vai retornar algo diferente de -1, no caso a posição, entao se ele achar, vai ser TRUE, e se nao achar vai ser FALSE
const existeValor = () => display.textContent.length > 0; // diz se tem mais de 0 caracteres, se  sim entt é true

const inserirDecimal = () => {
    if (!existeDecimal()) {
        if (existeValor()) {
            atualizarDisplay(',');
        } else{
            atualizarDisplay('0,');
        }
    }
}
document.getElementById('decimal').addEventListener('click', inserirDecimal);

