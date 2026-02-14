function verificarNumero(numero){

    if(numero > 0){
        alert(`El número ${numero} es positivo`);
    }else if(numero < 0){
        alert(`El número ${numero} es negativo`);
    }else{
        alert(`El número es cero`);
    }

}

let numero = Number(prompt('Ingrese un número:'));
verificarNumero(numero);
