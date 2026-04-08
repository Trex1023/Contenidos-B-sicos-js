let dat = true;

Tipo(dat)

function Tipo(dato) {

    if(dato === String(dato)){
        
       console.log("Es una cadena de texto")
    } else if(dato === Boolean(dato)){
        
       console.log("Es un booleano")
    } else if(dato === Number(dato)){
        
       console.log("Es un numero")
    }
}