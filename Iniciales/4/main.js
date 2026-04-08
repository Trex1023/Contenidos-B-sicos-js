let dat = Number(prompt("Ingresar valor"));
console.log("Es un numero:", Tipo(dat))

function Tipo(dato) {
    if(isNaN(dato)){
        return false;
    }
    return true;
}