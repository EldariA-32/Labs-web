const formulario = document.getElementById('formularioPalindromo');
const entTexto = document.getElementById('entradaTexto');
const result = document.getElementById('resultadoTexto');

// Acción al comprobar
formulario.addEventListener('submit', (evento) => {
        // Evitar que la página se recargue
    evento.preventDefault();

    const textoOriginal = entTexto.value.trim();

        // No permitir números
        if (/\d/.test(textoOriginal)) {
            result.textContent = "La frase o palabra no puede contener números";
            result.className = "error";
            return;
        }

        if (textoOriginal === "") {
            result.textContent = "";
            return;
        }

        // Se eliminan todos los signos del texto para dejar solo las letras sin espacios
        const textoLimpio = textoOriginal
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-zñ]/g, "");

        if (textoLimpio === "") {
            result.textContent = "Escribe letras";
            result.className = "error";
            return;
        }

        // Se invierte el texto limpio para determinar si se escribe igual
        const textoInvertido = textoLimpio.split('').reverse().join('');

        // Se compara y muestra el resultado
        if (textoLimpio === textoInvertido) {
            result.textContent = `"${textoOriginal}" es un palíndromo`;
            result.className = "success"; // Clase para estilo verde
        } else {
            result.textContent = `"${textoOriginal}" no es un palíndromo`;
            result.className = "fail"; // Clase para estilo rojo suave
        }

    });