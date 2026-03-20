// Relación de código con selectores
const valorCont = document.querySelector('.valor_cont');
const botonInc = document.querySelector('.incremento');
const botonDec = document.querySelector('.decremento');
const clicInc = document.querySelector('.clic_inc');
const clicDec = document.querySelector('.clic_dec');

// Variables de conteo
let contActual = 0;
let clicsInc = 0;
let clicsDec = 0;

// Actualización de conteo en pantalla
function actualizarPantalla() {
    valorCont.textContent = contActual;
    clicInc.textContent = clicsInc;
    clicDec.textContent = clicsDec;
}

// Acción del botón de incremento
botonInc.addEventListener('click', () => {
    contActual++;
    clicsInc++;

    if (clicsInc == 10) {
        clicsInc = 0;
        alert("Ya van 10 clics de incremento");
    }

    actualizarPantalla();
});

// Acción del botón de decremento
botonDec.addEventListener('click', () => {
    contActual--;
    clicsDec++;

    if (clicsDec == 10) {
        clicsDec = 0;
        alert("Ya van 10 clics de decremento");
    }

    actualizarPantalla();
});