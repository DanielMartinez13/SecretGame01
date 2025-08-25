let numeroSecreto = 0;
let intento = 0;
let listaNumerosAleatorios = [];
const LIMITE = 3;

condicionesIniciales();
function asignartexto(elemento, texto){
    let elementoHtml = document.querySelector(elemento)
    elementoHtml.innerHTML = texto;
}
function verificarIntento(){
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
   while (numeroUsuario !== numeroSecreto) {
        if (numeroSecreto > numeroUsuario) {
            asignartexto('p', 'El número secreto es mayor');
        } else {
            asignartexto('p', 'El número secreto es menor');
        }
        intento++;
        limpiar();
        return; // Salimos para permitir nuevo intento con otro valor
    }
    asignartexto('p', `¡Acertaste en ${intento + 1} intento(s)!`);
    document.getElementById('reiniciar').removeAttribute('disabled');
}
function reiniciarJuego(){
    limpiar();
    condicionesIniciales();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}
function generaNumeroSecreto() {
   if (listaNumerosAleatorios.length >= LIMITE) {
        console.warn("Ya se han generado todos los números posibles.");
        mostrarMensajeFinal();
        return null; // o puedes lanzar un error con throw
    }

    let numero = Math.floor(Math.random() * 10) + 1;

    if (listaNumerosAleatorios.includes(numero)) {
        return generaNumeroSecreto(); // recursividad controlada
    } else {
        listaNumerosAleatorios.push(numero);
        return numero;
    }
}
function limpiar(){
    let caja = document.querySelector('#valorUsuario').value = '';
}
function condicionesIniciales(){
    asignartexto('h1','juego del número secreto');
    asignartexto('p','ingresa un número del 1 al 10');
    numeroSecreto = generaNumeroSecreto();
    intento = 0;
}
function mostrarMensajeFinal() {
    asignartexto('p','🎉 Todos los números posibles ya se han sorteado.');
}