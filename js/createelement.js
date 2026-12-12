//let parrafo= document. createElement("p");
//parrafo.textContent= ("Parrafo creado con Js");
//document.body.append(parrafo);



let boton = document.getElementById("btn_crear")
boton.addEventListener("click", function(){
    let cd = document.createElement("div");
    cd.textContent = "este es un nuevo div";
    cd.style.border = "solid";
    cd.style.borderColor = "orange";
    cd.style.padding = "15px";
    cd.style.width = "40%";
    cd.style.border = 1.5;
    let p = document.createElement("p");
    p.textContent = "este es un nuevo parrafo";
    document.body.append(cd);
    document.body.append(p);

    let contenedor = document.getElementById("contenedor")
    contenedor.textContent=""

        document.body.append(contenedor);
    contenedor.appendChild(p)


    let btn2= document.getElementById("boton2");
    btn2.addEventListener("click", function(){
        cd.remove()
    })
});
