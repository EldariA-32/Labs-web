    const emailEnt = document.getElementById('email_ent');
    const mensajeFinal = document.getElementById('mensaje');
    const formCorreo = document.getElementById('form_correo');

    //Definición de la expresión regular para correos electrónicos
    const regexCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    //Función para validar el correo
    function validarCorreo() {
        const email = emailEnt.value.trim();

        // Limpieza previa
        emailEnt.classList.remove('valid', 'invalid');
        mensajeFinal.classList.remove('texto-error', 'texto-exito');

        if (email === "") {
            mensajeDiv.textContent = "";
            return;
        }

        if (regexCorreo.test(email)) {
            emailEnt.classList.add('valid');
            mensajeFinal.textContent = "Correo electrónico válido";
            mensajeFinal.classList.add('texto-exito');
            return true;
        } else {
            emailEnt.classList.add('invalid');
            mensajeFinal.textContent = "Error: El formato de correo no es válido.";
            mensajeFinal.classList.add('texto-error');
            return false;
        }
    }
    
    // Se valida cuando el usuario escribe
    emailEnt.addEventListener('input', validarCorreo);

    // Se valida cuando el usuario presiona el botón para ello
    formCorreo.addEventListener('submit', (event) => {
        event.preventDefault(); // Para evitar que la página se recargue
        
        if (!validarCorreo()) {
            console.log("Formulario no enviado por error de validación.");
        } else {
            alert("Formulario enviado correctamente.");
        }
    });