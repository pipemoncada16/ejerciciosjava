function edadFutura(edad){
    let edadEnDiez = edad + 10;
    alert(`En 10 años tendrás ${edadEnDiez} años`);
}

let edad = Number(prompt('Ingrese su edad actual:'));
edadFutura(edad);
