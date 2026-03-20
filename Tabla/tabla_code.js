// Arreglo de elementos de la tabla
let datos = [];

// Estado de la aplicación
let editando = false;        // Modos de edición y creación
let indiceEdicion = -1;      // Espacio del arreglo que se está editando

// Elementos del formulario
const form = document.getElementById('form_data');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const tituloForm = document.getElementById('titulo_form');

// Entradas del formulario
const inputNombre = document.getElementById('nombre');
const inputCategoria = document.getElementById('categoria');
const inputAño = document.getElementById('año');
const inputEditId = document.getElementById('edit_id');

// Elementos de la tabla y búsqueda
const tbody = document.getElementById('t_body');        // Filas de la tabla
const searchInput = document.getElementById('search_ent'); // Campo de búsqueda

// Modifica la tabla en pantalla basándose en los datos del arreglo
function renderizarTabla(listaDatos) {
    // Limpieza de tabla actual
    tbody.innerHTML = ""; 

    // Verificación de datos (si hay o no)
    if (listaDatos.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center; padding:20px; color:#888;">
                    No hay elementos en la tabla. Añade uno nuevo
                </td>
            </tr>
        `;
        return;
    }

    // Creación de fila por cada elemento del arreglo
    listaDatos.forEach((item) => {
        const indexOriginal = datos.indexOf(item);

        const fila = document.createElement('tr');

        fila.innerHTML = `
            <td class="celda">${item.nombre}</td>
            <td class="celda">${item.categoria}</td>
            <td class="celda">${item.año}</td>
            <td class="celda">
                <button class="btn-accion btn-editar" onclick="prepararEdicion(${indexOriginal})">Editar</button>
                <button class="btn-accion btn-eliminar" onclick="eliminarItem(${indexOriginal})">Eliminar</button>
            </td>
        `;

        tbody.appendChild(fila);
    });
}

// Acción de añadir o editar elemento
form.addEventListener('submit', (e) => {
    e.preventDefault(); 

    // Crea un objeto con los datos del formulario
    const nuevoItem = {
        nombre: inputNombre.value,
        categoria: inputCategoria.value,
        año: parseInt(inputAño.value)
    };

    // Verificar si estamos en modo edición o modo creación
    if (editando) {
        datos[indiceEdicion] = nuevoItem;
        resetFormulario();
    }
    else {
        datos.push(nuevoItem);
        form.reset();
    }

    renderizarTabla(datos);
});

// Acción de eliminar elemento
function eliminarItem(index) {
    // Pedir confirmación antes de eliminar
    if(confirm("¿Seguro que quieres borrar este elemento?")) {
        datos.splice(index, 1);
        
        if (editando && index === indiceEdicion) {
            resetFormulario();
        }
        
        renderizarTabla(datos);
    }
}

// Carga un elemento en el formulario para editarlo
function prepararEdicion(index) {
    const item = datos[index];
    
    inputNombre.value = item.nombre;
    inputCategoria.value = item.categoria;
    inputAño.value = item.año;

    editando = true;
    indiceEdicion = index;

    // Cambio de interfaz para indicar que se está editando
    submitBtn.value = "Actualizar";                    
    submitBtn.style.backgroundColor = "#f39c12";      
    tituloForm.textContent = "Editando Elemento";     
    cancelBtn.style.display = "inline-block";         
    
    document.querySelector('.cuerpo_form').scrollIntoView({ behavior: 'smooth' });
}

// Vuelve el formulario a su estado original
function resetFormulario() {
    editando = false;
    indiceEdicion = -1;
    form.reset();
    
    // Restauración de interfaz a modo Añadir
    submitBtn.value = "Añadir";
    submitBtn.style.backgroundColor = "#27ae60";
    tituloForm.textContent = "Añadir Nuevo Elemento";
    cancelBtn.style.display = "none";
}

// Acción para el botón cancelar
cancelBtn.addEventListener('click', resetFormulario);

// Acción de filtro
searchInput.addEventListener('input', (e) => {
    const texto = e.target.value.toLowerCase();
    
    // Crea un nuevo arreglo con los elementos que cumplen la condición
    const filtrados = datos.filter(item => {
        // includes() verifica si el texto está dentro del string
        // Convertimos todo a minúsculas para que la búsqueda no sea sensible a mayúsculas
        return item.nombre.toLowerCase().includes(texto) || 
            item.categoria.toLowerCase().includes(texto) ||
            item.año.toString().includes(texto);
    });

    renderizarTabla(filtrados);
});

let ordenAscendente = true;  // Controla la dirección del orden

// Ordena los elementos de la tabla
function sortTable(clave) {
    // Alternar entre ascendente y descendente cada vez que se hace clic
    ordenAscendente = !ordenAscendente; 

    datos.sort((a, b) => {
        if (a[clave] < b[clave]) return ordenAscendente ? -1 : 1;
        if (a[clave] > b[clave]) return ordenAscendente ? 1 : -1;
        return 0;  // Si son iguales, no cambiar orden
    });

    // Si hay un filtro activo, aplicamos el orden sobre los datos filtrados
    const textoBusqueda = searchInput.value.toLowerCase();
    if(textoBusqueda) {
        const filtrados = datos.filter(item => {
            return item.nombre.toLowerCase().includes(textoBusqueda) || 
                item.categoria.toLowerCase().includes(textoBusqueda) ||
                item.año.toString().includes(textoBusqueda);
        });
        renderizarTabla(filtrados);
    } else {
        renderizarTabla(datos);
    }
}

renderizarTabla(datos);