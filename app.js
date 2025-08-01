let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let chute;
let tentativas = 0;
const limiteTentativas = 10;

function verificarChute() {
    const inputChute = document.getElementById('inputChute');
    chute = Number(inputChute.value);
    tentativas++;
    if (tentativas > limiteTentativas) {
        document.getElementById('mensagem').innerText = `Você excedeu o número máximo de tentativas (${limiteTentativas}). O número secreto era ${numeroSecreto}.`;
        document.getElementById('inputChute').disabled = true;
        document.getElementById('btnReiniciar').style.display = 'inline';
        return;
    }

    if (chute < 1 || chute > 100 || isNaN(chute)) {
        document.getElementById('mensagem').innerText = 'Por favor, digite um número entre 1 e 100.';
        return;
    }

    if (chute === numeroSecreto) {
        document.getElementById('mensagem').innerText = `🎉 Parabéns! Você acertou o número ${numeroSecreto} em ${tentativas} tentativas!`;
        document.getElementById('inputChute').disabled = true;
        document.getElementById('btnReiniciar').style.display = 'inline';
    } else if (chute < numeroSecreto) {
        document.getElementById('mensagem').innerText = `O número secreto é maior que ${chute}.`;
    } else {
        document.getElementById('mensagem').innerText = `O número secreto é menor que ${chute}.`;
    }

    document.getElementById('tentativas').innerText = `Tentativas: ${tentativas}`;
}

function reiniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;
    document.getElementById('mensagem').innerText = '';
    document.getElementById('tentativas').innerText = '';
    document.getElementById('inputChute').value = '';
    document.getElementById('inputChute').disabled = false;
    document.getElementById('btnReiniciar').style.display = 'none';
}