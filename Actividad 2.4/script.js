const usuarioCorrecto = "admin";
const passwordCorrecto = "12345";

function validarContenido() {

    let usuario = document.getElementById("usuario").value.trim();
    let password = document.getElementById("password").value.trim();
    let modal = new bootstrap.Modal(
        document.getElementById("modalError")
    );

    let mensaje = document.getElementById("mensajeModal");
    // Validación de usuario
    if (usuario === "") {

        mensaje.textContent =
            "El campo Usuario se encuentra vacío.";
        modal.show();
        return;
    }

    // Validación de contraseña
    if (password === "") {
        mensaje.textContent =
            "El campo Contraseña se encuentra vacío.";
        modal.show();
        return;
    }

    // Validación de credenciales
    if (usuario !== usuarioCorrecto ||
        password !== passwordCorrecto) {
        mensaje.textContent =
            "Usuario o contraseña incorrectos.";
        modal.show();
        return;
    }
    // Login correcto
    document.getElementById("div-formulario").style.display = "none";
    document.getElementById("div-principal").style.display = "block";

}

function cerrarSesion() {

    document.getElementById("div-principal").style.display = "none";
    document.getElementById("div-formulario").style.display = "block";
    document.getElementById("usuario").value = "";
    document.getElementById("password").value = "";
}