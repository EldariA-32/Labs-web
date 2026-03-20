class Empleado {
    constructor(id, nombre, apellido, email, telefono, salario, fechaNacimiento, foto = null) {
        this.id = id;
        this.nombre = nombre;
        this.apellido = apellido;
        this.email = email;
        this.telefono = telefono;
        this.salario = parseFloat(salario);
        this.fechaNacimiento = fechaNacimiento;
        this.foto = foto;
        this.fechaRegistro = new Date();
    }

    getNombreCompleto() {
        return `${this.nombre} ${this.apellido}`;
    }

    calcularEdad() {
        const hoy = new Date();
        const nacimiento = new Date(this.fechaNacimiento);
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        const mes = hoy.getMonth() - nacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
            edad--;
        }
        return edad;
    }

    getSalarioFormateado() {
        return `$${this.salario.toLocaleString('en-US')} CUP`;
    }

    getFotoURL() {
        return this.foto || null;
    }
}


class GestorEmpleados {
    constructor() {
        this.empleados = [];
        this.contadorId = 1;
        this.cargarDesdeLocalStorage();
    }

    añadirEmpleado(nombre, apellido, email, telefono, salario, fechaNacimiento, foto = null) {
        const nuevoEmpleado = new Empleado(
            this.contadorId,
            nombre,
            apellido,
            email,
            telefono,
            salario,
            fechaNacimiento,
            foto
        );
        this.empleados.push(nuevoEmpleado);
        this.contadorId++;
        this.guardarEnLocalStorage();
        return nuevoEmpleado;
    }

    eliminarEmpleado(id) {
        this.empleados = this.empleados.filter(empleado => empleado.id !== id);
        this.guardarEnLocalStorage();
    }

    buscarEmpleados(termino) {
        const terminoLower = termino.toLowerCase();
        return this.empleados.filter(empleado => 
            empleado.nombre.toLowerCase().includes(terminoLower) ||
            empleado.apellido.toLowerCase().includes(terminoLower) ||
            empleado.email.toLowerCase().includes(terminoLower) ||
            empleado.telefono.includes(terminoLower)
        );
    }

    obtenerTodosEmpleados() {
        return this.empleados;
    }

    obtenerContador() {
        return this.empleados.length;
    }

    guardarEnLocalStorage() {
        const datosJSON = JSON.stringify(this.empleados);
        localStorage.setItem('empleadosDB', datosJSON);
        localStorage.setItem('contadorId', this.contadorId);
    }

    cargarDesdeLocalStorage() {
        const datosGuardados = localStorage.getItem('empleadosDB');
        const contadorGuardado = localStorage.getItem('contadorId');
        
        if (datosGuardados) {
            const datosParseados = JSON.parse(datosGuardados);
            this.empleados = datosParseados.map(datos => {
                return new Empleado(
                    datos.id,
                    datos.nombre,
                    datos.apellido,
                    datos.email,
                    datos.telefono,
                    datos.salario,
                    datos.fechaNacimiento,
                    datos.foto
                );
            });
        }
        
        if (contadorGuardado) {
            this.contadorId = parseInt(contadorGuardado);
        }
    }
}

class InterfazUsuario {
    constructor(gestor) {
        this.gestor = gestor;
        
        this.form = document.getElementById('empleado_form');
        this.tableBody = document.getElementById('t_body');
        this.searchInput = document.getElementById('ent_busqueda');
        this.employeeCount = document.getElementById('cont_empleado');
        this.noEmployees = document.getElementById('noEmpleados');
        
        // Entradas del formulario
        this.inputNombre = document.getElementById('nombre');
        this.inputApellido = document.getElementById('apellido');
        this.inputEmail = document.getElementById('email');
        this.inputTelefono = document.getElementById('telefono');
        this.inputSalario = document.getElementById('salario');
        this.inputFecha = document.getElementById('fecha');
        this.inputImagen = document.getElementById('imagen');
        
        this.submitBtn = this.form.querySelector('.add_btn');

        this.inicializarEventos();
        this.renderizarTabla();
    }

    inicializarEventos() {
        this.form.addEventListener('submit', (e) => this.manejarSubmit(e));
        this.searchInput.addEventListener('input', (e) => this.manejarBusqueda(e));
    }

    async manejarSubmit(e) {
        e.preventDefault();

        // Se obtienen los valores de los nuevos ID
        const nombre = this.inputNombre.value.trim();
        const apellido = this.inputApellido.value.trim();
        const email = this.inputEmail.value.trim();
        const telefono = this.inputTelefono.value.trim();
        const salario = this.inputSalario.value;
        const fechaNacimiento = this.inputFecha.value;
        
        // Validación de campos
        if (!nombre || !apellido || !email || !telefono || !salario || !fechaNacimiento) {
            alert('Por favor completa todos los campos requeridos');
            return;
        }

        // Procesamiento de imagen
        let fotoURL = null;
        if (this.inputImagen.files && this.inputImagen.files[0]) {
            fotoURL = await this.procesarImagen(this.inputImagen.files[0]);
        }

        // Añadir empleado
        this.gestor.añadirEmpleado(
            nombre,
            apellido,
            email,
            telefono,
            salario,
            fechaNacimiento,
            fotoURL
        );

        // Limpiar formulario
        this.form.reset();

        // Actualizar tabla
        this.renderizarTabla();
        alert('Empleado añadido correctamente');
    }

    procesarImagen(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = (e) => reject(e);
            reader.readAsDataURL(file);
        });
    }

    renderizarTabla(listaEmpleados = null) {
        const empleados = listaEmpleados || this.gestor.obtenerTodosEmpleados();
        this.tableBody.innerHTML = '';
        this.employeeCount.textContent = `(${empleados.length})`;

        if (empleados.length === 0) {
            this.noEmployees.classList.add('show');
            return;
        } else {
            this.noEmployees.classList.remove('show');
        }

        empleados.forEach(empleado => {
            const fila = this.crearFilaEmpleado(empleado);
            this.tableBody.appendChild(fila);
        });
    }

    crearFilaEmpleado(empleado) {
        const fila = document.createElement('tr');
        let fotoHTML;
        
        if (empleado.getFotoURL()) {
            fotoHTML = `<img src="${empleado.getFotoURL()}" alt="Foto" class="profile-img">`;
        } else {
            fotoHTML = `<div class="no-photo">👤</div>`;
        }

        fila.innerHTML = `
            <td>${fotoHTML}</td>
            <td><strong>${empleado.getNombreCompleto()}</strong></td>
            <td>${empleado.email}</td>
            <td>${empleado.telefono}</td>
            <td>${empleado.getSalarioFormateado()}</td>
            <td>${empleado.calcularEdad()} años</td>
            <td>
                <button class="btn-delete" onclick="interfaz.eliminarEmpleado(${empleado.id})">
                    Eliminar
                </button>
            </td>
        `;
        return fila;
    }

    manejarBusqueda(e) {
        const termino = e.target.value.trim();
        if (termino === '') {
            this.renderizarTabla();
        } else {
            const resultados = this.gestor.buscarEmpleados(termino);
            this.renderizarTabla(resultados);
        }
    }

    eliminarEmpleado(id) {
        if (confirm('¿Estás seguro de que quieres eliminar este empleado?')) {
            this.gestor.eliminarEmpleado(id);
            this.renderizarTabla();
        }
    }
}

const gestor = new GestorEmpleados();
const interfaz = new InterfazUsuario(gestor);
window.interfaz = interfaz;

console.log('Sistema de Gestión de Empleados iniciado');