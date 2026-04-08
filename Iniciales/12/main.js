let arr = [1, 'a', "hola", true, null, undefined, "mundo", 1, "dr"]
let tipos = TiposDeDato(arr);

console.log(arr)
console.log(tipos)

function TiposDeDato(array) {
  return array.map(elemento => typeof elemento);
}