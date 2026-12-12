// Función que resalta elementos con JS
let tarjetas = document.getElementsByClassName("tarjeta");
let resultado = document.getElementById("resultado");
console.log(tarjetas);

let resalta = document.getElementById("btnResaltar");
resalta.addEventListener("click", function(){
    //alert("Click al boton");

    for (let x=0; x<tarjetas.length;x++){
        tarjetas[x].classList.add("resalta")
    }

});

document.getElementById("btnPrimera").addEventListener("click", () =>{
    tarjetas[0].classList.add("resalta")
})

document.getElementById("btnContar").addEventListener("click", () =>{
    resultado.textContent = "Total de tarjetas " + tarjetas.length;
})


let colores = ["red", "blue", "green", "purple", "orange", "teal", "crimson"];
let contadorColor = 0; // lleva la cuenta de qué color toca ahora

let quitar = document.getElementById("btnQuitar");
quitar.addEventListener("click", () => {
    for (let x = 0; x < tarjetas.length; x++) {
        tarjetas[x].classList.remove("resalta");
    }

    
    if (tarjetas.length > 0) {
        tarjetas[0].remove();

        
        resultado.textContent = "Tarjeta eliminada";
        resultado.style.color = colores[contadorColor];

        
        contadorColor = (contadorColor + 1) % colores.length;
    } 
}); js