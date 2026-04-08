const año = Number(prompt("Ingresar año"))
const mes = Number(prompt("Ingresar mes"))
const dia = Number(prompt("Ingresar dia"))
let op

do {
  let nombre = prompt("Ingresar Nombre")
  let naño = Number(prompt("Ingresar año de nacimiento"))
  let nmes = Number(prompt("Ingresar mes de nacimiento"))
  let ndia = Number(prompt("Ingresar dia de nacimiento"))
  let edad = calcular(naño, nmes, ndia)
  alert(nombre+" tiene "+edad+" años")
  op = prompt("Continuar: si;  Salir: cualquier otra cosa")
} while (op == "si");

function calcular(Naño, Nmes, Ndia){
  let ed = año -  Naño - 1
  if(Nmes <= mes && Ndia <= dia){
    ed += 1
  }
  return ed
}