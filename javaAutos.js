var tipoActual = "";

function filtrar(categoria) {
  var autos = document.getElementsByClassName("auto");
  var i = 0;

  while (i < autos.length) {
    if (categoria == "todas") {
      autos[i].style.display = "block";
    } else if (autos[i].className == "auto " + categoria) {
      autos[i].style.display = "block";
    } else {
      autos[i].style.display = "none";
    }
    i = i + 1;
  }
}

function abrirInfo(nombreAuto, tipoAuto, precioAuto, descripcionAuto) {
  tipoActual = tipoAuto;

  document.getElementById("titulo-info").textContent = nombreAuto;
  document.getElementById("tipo-info").textContent = tipoAuto;
  document.getElementById("precio-info").textContent = precioAuto;
  document.getElementById("detalle-info").textContent = descripcionAuto;

  document.getElementById("caja-info").style.display = "flex";
}

function cerrarInfo() {
  document.getElementById("caja-info").style.display = "none";
}

function irAFormulario() {
  document.getElementById("campo-tipo").value = tipoActual;
  document.getElementById("caja-info").style.display = "none";
  document.getElementById("contacto").scrollIntoView();
}

function enviarDatos() {
  var nombre = document.getElementById("campo-nombre").value;
  var telefono = document.getElementById("campo-telefono").value;
  var correo = document.getElementById("campo-correo").value;
  var tipo = document.getElementById("campo-tipo").value;
  var fecha = document.getElementById("campo-fecha").value;
  var hora = document.getElementById("campo-hora").value;

  if (nombre == "" || correo == "") {
    alert("Escribe tu nombre y tu correo antes de enviar.");
  } else {
    document.getElementById("texto-gracias").textContent =
      "Gracias " + nombre + ", tu cita para " + tipo + " quedó registrada.";
    document.getElementById("datos-gracias").textContent =
      "Fecha: " + fecha + " | Hora: " + hora + " | Tel: " + telefono + " | Correo: " + correo;
    document.getElementById("caja-gracias").style.display = "flex";
  }
}

function cerrarGracias() {
  document.getElementById("caja-gracias").style.display = "none";
}

