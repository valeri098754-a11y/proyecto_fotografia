let trabajos = [
  {
    nombre: 'Sofía Mendoza',
    fechaPedido: '2026-12-01',
    anticipo: 800,
    fechaEntrega: '2026-12-15',
    descripcion: 'Sesión retrato en bosque',
    estatus: 'Pendiente'
  },
  {
    nombre: 'Carlos Hernández',
    fechaPedido: '2026-12-03',
    anticipo: 1200,
    fechaEntrega: '2026-12-18',
    descripcion: 'Cobertura evento botánico',
    estatus: 'En Proceso'
  },
  {
    nombre: 'Mariana López',
    fechaPedido: '2026-12-05',
    anticipo: 500,
    fechaEntrega: '2026-12-20',
    descripcion: 'Fotografía de producto floral',
    estatus: 'Pendiente'
  }
];

 let tablaTrabajos = document.querySelector("#tablaTrabajos");
    tablaTrabajos.innerHTML = "";

 for (x of trabajos) {
  let fila = document.createElement("tr");
  fila.innerHTML = `<td>${x.nombre}</td>
    <td>${x.fechaPedido}</td>
    <td>$${x.anticipo}</td>
    <td>${x.fechaEntrega}</td>
    <td>${x.descripcion}</td>
    <td>${x.estatus}</td>`;

  tablaTrabajos.appendChild(fila);
}