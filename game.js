const palavras = ["desenvolvimento", "sistema", "algoritmo", "servidor", "banco", "dados", "teclado", "variavel"];

let pontos = 0;
let tempo = 30;
let palavraAtual = "";
let relogio;

const elementoPalavra = document.getElementById('palavra');
const elementoCampo = document.getElementById('campo');
const elementoPontos = document.getElementById('pontos');
const elementoTempo = document.getElementById('tempo');
const botao = document.getElementById('botao');

botao.addEventListener('click', function() {
    pontos = 0;
    tempo = 30;
    
    elementoCampo.disabled = false;
    elementoCampo.value = "";
    elementoCampo.focus();
    botao.disabled = true;
    
    elementoPontos.textContent = pontos;
    elementoTempo.textContent = tempo;
    
    sortearPalavra();
    
    relogio = setInterval(atualizarTempo, 1000);
});

elementoCampo.addEventListener('input', function() {
    if (elementoCampo.value === palavraAtual) {
        pontos = pontos + palavraAtual.length;
        elementoPontos.textContent = pontos;
        
        elementoCampo.value = "";
        sortearPalavra();
    }
});

function sortearPalavra() {
    let indice = Math.floor(Math.random() * palavras.length);
    palavraAtual = palavras[indice];
    elementoPalavra.textContent = palavraAtual;
}

function atualizarTempo() {
    tempo = tempo - 1;
    elementoTempo.textContent = tempo;
    
    if (tempo === 0) {
        clearInterval(relogio);
        elementoCampo.disabled = true;
        botao.disabled = false;
        elementoPalavra.textContent = "Fim de Jogo!";
    }
}