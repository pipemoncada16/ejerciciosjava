function calcularPromedio(n1, n2, n3){

    let promedio = (n1 + n2 + n3) / 3;
    alert(`El promedio es ${promedio}`);

}

let nota1 = Number(prompt('Ingrese la primera nota:'));
let nota2 = Number(prompt('Ingrese la segunda nota:'));
let nota3 = Number(prompt('Ingrese la tercera nota:'));

calcularPromedio(nota1, nota2, nota3);
