let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function AsignarTextosElementos (elemento, texto) {
    let elementohtml = document.querySelector(elemento);
elementohtml.innerHTML = texto;
return;
}

function verificarIntento (){
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value) ;
FORMACIÓNARR
console.log (numeroSecreto);
    if (numeroUsuario === numeroSecreto){
        AsignarTextosElementos ('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'} `);

        document.getElementById ('reiniciar').removeAttribute ('disabled');


    // EL USUARIO NO ACERTO
    } else {
    if (numeroSecreto > numeroUsuario) {
        AsignarTextosElementos ('p', 'El número es mayor');
    }
    else {
        AsignarTextosElementos ('p', 'El número es menor');
    }

    intentos ++;
    }


    return;
}
function limpiarCaja (){
    document.querySelector('#valorUsuario').value = '';

}


function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random ()*numeroMaximo)+1;
//si ya sorteamos todos los numero
if (listaNumerosSorteados.length == numeroMaximo){
    AsignarTextosElementos('p','Ya se sortearon todos los números posibles');
}
else {
// si el numero generado esta en la lista



    if (listaNumerosSorteados.includes (numeroGenerado)){

    }
    else {
        listaNumerosSorteados.push (numeroGenerado);
        return numeroGenerado;
    }
}
}

function condicionesIniciales (){
AsignarTextosElementos('h1' , 'Juego del numero secreto');
AsignarTextosElementos('p' , `Indicame un número de 1 a ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;
}

function reiniciarJuego() {
    //Vamos a reiniciar la caja primero
    limpiarCaja();
    //Indicar mensaje de intervalo de numeros
    mensajesIniciales ();
    //Generar numero aletorio
    numeroSecreto = generarNumeroSecreto()
    //reiniciar  el numero de intentos
    intentos= 1;
    //deshabilitar el boton nuevo juego
    document.getElementById ('#reiniciar').setAttribute('disabled','true');

}

condicionesIniciales ();


