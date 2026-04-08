console.log("1 Convertir String A Numero")
console.log("2 Convertir Numero A String")
console.log("3 Convertir Booleano A String")
console.log("4 Convertir String A Booleano")
let op = Number(prompt("Opcion a elegir: "))

switch (op) {
    case 1:
        convertirStringANumero()
        break;
    case 2:
        convertirNumeroAString()
        break;
    case 3:
        convertirBooleanoAString()
        break;
    case 4:
        convertirStringABooleano()
        break;

    default:
        console.log("Error")
        break;
}

function mostrar(dato){
    console.log(dato)
    console.log(typeof(dato))
}

function convertirStringANumero(){
    let dat = prompt("Ingresar dato: ")
    mostrar(dat)
    dat = Number(dat);
    mostrar(dat)
}

function convertirNumeroAString(){
    let dat = Number(prompt("Ingresar dato: "))
    mostrar(dat)
    dat = String(dat);
    mostrar(dat)
}

function convertirBooleanoAString(){
    let dat = Boolean(prompt("Ingresar dato: "))
    mostrar(dat)
    dat = String(dat);
    mostrar(dat)
}

function convertirStringABooleano(){
    let dat = prompt("Ingresar dato: ")
    mostrar(dat)
    dat = Boolean(dat);
    mostrar(dat)
}