 let mostra = document.getElementById("mostra")

 function numero(valor) {
    display.value += valor;
}

function dividir(operador) {
    display.value += operador;
}


function limpar() {
    display.value = '';
}


function apagar() {
    display.value = display.value.slice(0, -1);
}


function igual() {
    try {
        
        let expressao = display.value
            .replace(/÷/g, '/')
            .replace(/X/g, '*');
        
        display.value = eval(expressao);
    } catch (error) {
        display.value = "Erro"; 
    }
}
function fracao() {
    if (display.value) {
        display.value = 1 / parseFloat(display.value);
    }
}

function potencia() {
    if (display.value) {
        
        display.value = Math.pow(parseFloat(display.value), 2);
    }
}

function porcentagem() {
    if (display.value) {
        display.value = parseFloat(display.value) / 100;
    }
}