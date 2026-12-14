//es el arreglo con la informacion de cada tejeta o recuadro del portafolio
let colecciones = [
    {
        titulo: "Niebla entre pinos",
        desc:"Captura tomadas al amanecer entre bosques templados y neblina baja, buscando transmitir calma y profundidad natural.",
        fotos: ["./imagenes/b1.jpg", "./imagenes/b2.jpg", "./imagenes/b3.jpg"]
    },

    {
       titulo: "Noche Estrellada",
    desc: "Fotografía nocturna de larga exposición realizada lejos de la contaminación lumínica de la ciudad.",
    fotos: ["./imagenes/noche1.jpg", "./imagenes/noche2.jpg", "./imagenes/noche3.jpg"] 
    },
    { 
    titulo: "Tarde de Lavanda",
    desc: "Serie enfocada en los tonos violetas y la luz cálida del atardecer sobre los campos abiertos.",
    fotos: ["./imagenes/lavanda3.jpg", "./imagenes/lavanda2.jpg", "./imagenes/lavanda4.jpg"]
    },
    {
        titulo: "Vuelo Esmeralda",
    desc: "Fotografía de alta velocidad para congelar el movimiento de las alas en pleno vuelo.",
    fotos: ["./imagenes/alas1.jpg", "./imagenes/alas4.jpg", "./imagenes/alas3.jpg"]
    },
    {
        titulo: "Mirada del Bosque",
    desc: "Retratos espontáneos de fauna silvestre en su hábitat natural sin alterar su entorno.",
    fotos: ["./imagenes/mirada1.jpg", "./imagenes/mirada2.jpg", "./imagenes/mirada3.jpg"]
    },
    {
       titulo: "Fuerza Silvestre",
    desc: "Sesión documental que resalta la expresión y textura del pelaje bajo luz filtrada.",
    fotos: ["./imagenes/fauna1.jpg", "./imagenes/fauna2.jpg", "./imagenes/fauna3.jpg"] 
    },
    {
        titulo: "Rocío Matutino",
    desc: "Fotografía macro de primeras horas de la mañana cuando las gotas de agua reflejan el sol.",
    fotos: ["./imagenes/gotas1.jpg", "./imagenes/gotas2.jpg", "./imagenes/gotas3.jpg"]
    },
    {
        titulo: "Jardín Marino",
    desc: "Exploración de colores y formas orgánicas bajo el agua con iluminación natural.",
    fotos: ["./imagenes/mar2.jpg", "./imagenes/mar1.jpg", "./imagenes/mar4.jpg"]
    },
    {
        titulo: "Luz de Primavera",
    desc: "Detalles botánicos en primer plano destacando la delicadeza de los pétalos.",
    fotos: ["./imagenes/primavera1.jpg", "./imagenes/primavera2.jpg", "./imagenes/primavera3.jpg"]
    }
];
// llaman los id del html
let ventana = document. getElementById("ventana_informacion");
let caja = document. getElementById("contenido");
let botones = document.querySelectorAll(".verMas");

// se recorre todos lo botena para agarrar el evento click
for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", function(){

        let datos = colecciones[i];
// el caja model borra lo que queda andentro y lo deja en blanco y escribe la etiquetas nuevas
//h3 y p, meten el titulo y la dercripcion que de de las foto
 // el modal_fotos con los 3 img crean el contenedor y mete las 3 fotos     
     
        caja.innerHTML =`
       <h3>${datos.titulo}</h3> 
      <p>${datos.desc}</p>
       
      <div class="modal_fotos">
        <img src="${datos.fotos[0]}" alt="Foto 1">
        <img src="${datos.fotos[1]}" alt="Foto 2">
        <img src="${datos.fotos[2]}" alt="Foto 3">
      </div>
      <br>
      <button type="button" class="verMas" onclick="cerrarModal()">Cerrar</button>
    `;
    ventana.style.display = "flex";
       });
}


    //aqui se cierra el recuadro y lo centra en la pantalla
    function cerrarModal() {
  ventana.style.display = "none";
}


 
