function enviar() {

    let nombre = document.getElementById("nombre").value;
    let apellidoPaterno = document.getElementById("apellidoPaterno").value;
    let apellidoMaterno = document.getElementById("apellidoMaterno").value;
    let telefono = document.getElementById("telefono").value;
    let direccion = document.getElementById("direccion").value;
    let correo = document.getElementById("correo").value;

    let lista = document.getElementById("registros");

    let registro = document.createElement("li");

    registro.innerHTML = "Nombre: " + nombre +
    "<br>Apellido Paterno: " + apellidoPaterno +
    "<br>Apellido Materno: " + apellidoMaterno +
    "<br>Telefono: " + telefono +
    "<br>Direccion: " + direccion +
    "<br>Correo: " + correo;

    lista.appendChild(registro);

}