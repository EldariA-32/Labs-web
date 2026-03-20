// Esperar a que el html esté cargado
document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('formBusqueda');
    const input = document.getElementById('inputUsuario');
    const mensaje = document.getElementById('mensaje');
    const perfil = document.getElementById('perfil');
    const reposSection = document.getElementById('repositorios');
    const listaRepos = document.getElementById('listaRepos');

    // Buscar usuario en GitHub
    async function buscarUsuario(username) {
        try {
            // Limpiar mensajes anteriores
            mensaje.textContent = '';
            mensaje.className = '';
            
            // Se entra a GitHub para obtener datos del usuario
            const respuesta = await fetch(`https://api.github.com/users/${username}`);
            
            // Si el usuario no existe
            if (!respuesta.ok) {
                throw new Error('Usuario no encontrado');
            }
            
            const usuario = await respuesta.json();
            
            // Se muestran los datos del usuario
            document.getElementById('avatar').src = usuario.avatar_url;
            document.getElementById('username').textContent = `@${usuario.login}`;
            document.getElementById('bio').textContent = usuario.bio || 'Sin biografía';
            document.getElementById('repos').textContent = usuario.public_repos;
            document.getElementById('followers').textContent = usuario.followers;
            document.getElementById('linkGithub').href = usuario.html_url;
            
            perfil.classList.remove('oculto');
            
            await mostrarRepositorios(username);
            
            mensaje.textContent = 'Perfil cargado';
            mensaje.classList.add('exito');
            
        } catch (error) {
            mensaje.textContent = error.message;
            mensaje.classList.add('error');
            perfil.classList.add('oculto');
            reposSection.classList.add('oculto');
            console.error('Error:', error);
        }
    }

    // Función para obtener y mostrar repositorios
    async function mostrarRepositorios(username) {
        try {
            // Se entra a Github para obtener repositorios (máx. 5)
            const respuesta = await fetch(
                `https://api.github.com/users/${username}/repos?sort=updated&per_page=5`
            );
            
            const repos = await respuesta.json();
            
            // Limpieza de lista anterior
            listaRepos.innerHTML = '';
            
            // Si no tiene repositorios
            if (repos.length === 0) {
                reposSection.classList.add('oculto');
                return;
            }
            
            repos.forEach(repo => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <a href="${repo.html_url}" target="_blank">${repo.name}</a>
                    ${repo.description ? `<br><small>${repo.description}</small>` : ''}
                `;
                listaRepos.appendChild(li);
            });
            
            // Se muestra la sección de repositorios
            reposSection.classList.remove('oculto');
            
        } catch (error) {
            console.error('Error cargando repositorios:', error);
            reposSection.classList.add('oculto');
        }
    }

    // Acción cuando se envía el formulario
    form.addEventListener('submit', (evento) => {
        evento.preventDefault();
        
        const username = input.value.trim();
        
        if (username) {
            buscarUsuario(username);
        }
    });
});