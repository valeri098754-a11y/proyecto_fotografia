let datos = [];

let btnEnviar = document.getElementById('formulario');
btnEnviar.addEventListener("click", function(e) {
  e.preventDefault();

  let nom = document.querySelector("#nombre").value;
   let fPed = document.querySelector("#fechaPedido").value;
  let ant = document.querySelector("#anticipo").value;
  let fEnt = document.querySelector("#fechaEntrega").value;
  let desc = document.querySelector("#descripcion").value;
  let est = document.querySelector("#estatus").value;

  document.getElementById("err_nombre").textContent = "";
  document.getElementById("err_fechaPedido").textContent = "";
  document.getElementById("err_anticipo").textContent = "";
  document.getElementById("err_fechaEntrega").textContent = "";
  document.getElementById("err_descripcion").textContent = "";

  let valido = true;

  if (nom.trim() === "") {
    document.getElementById("err_nombre").textContent = "Ingresa el nombre";
    valido = false;
  }
  if (fPed === "") {
    document.getElementById("err_fechaPedido").textContent = "Selecciona fecha de pedido";
    valido = false;
  }
  if (ant === "" || Number(ant) < 0) {
    document.getElementById("err_anticipo").textContent = "Ingresa un anticipo válido";
    valido = false;
  }
  if (fEnt === "") {
    document.getElementById("err_fechaEntrega").textContent = "Selecciona fecha de entrega";
    valido = false;
  } else if (fPed !== "" && fEnt < fPed) {
    document.getElementById("err_fechaEntrega").textContent = "La entrega no puede ser antes del pedido";
    valido = false;
  }
  if (desc.trim() === "") {
    document.getElementById("err_descripcion").textContent = "Escribe una descripción";
    valido = false;
  }

  if (!valido) {
    return;
  }

  datos.push({
    nombre: nom,
    fechaPedido: fPed,
    anticipo: ant,
    fechaEntrega: fEnt,
    descripcion: desc,
    estatus: est
  });

  let tabla = document.getElementById("tablaTrabajos");
  let ultimo = datos[datos.length - 1];

  let f = document.createElement("tr");
  let c1 = document.createElement("td");
  let c2 = document.createElement("td");
  let c3 = document.createElement("td");
  let c4 = document.createElement("td");
  let c5 = document.createElement("td");
  let c6 = document.createElement("td");

  c1.textContent = ultimo.nombre;
   c2.textContent =  ultimo.fechaPedido;
  c3.textContent  = "$" + ultimo.anticipo;
  c4.textContent = ultimo.fechaEntrega;
  c5.textContent = ultimo.descripcion;
  c6.textContent = ultimo.estatus;

   f.appendChild(c1);
   f.appendChild(c2);
  f.appendChild(c3);
  f.appendChild(c4);
  f.appendChild(c5);
  f.appendChild(c6);

  tabla.appendChild(f);

  let fd = document.getElementById("formularioDatos");
  fd.reset();
  document.getElementById('nombre').focus();
});