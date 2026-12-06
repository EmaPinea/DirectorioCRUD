
// API REST
const url = "https://jsonplaceholder.typicode.com/users";

// Capturar elementos del HTML
let formRegistro = document.getElementById("formRegistro");
let nombre = document.getElementById("nombre");
let correo = document.getElementById("correo");
let telefono = document.getElementById("telefono");

let btnGuardar = document.getElementById("btnGuardar");
let btnCancelar = document.getElementById("btnCancelar");
let btnCargar = document.getElementById("btnCargar");
let btnBuscar = document.getElementById("btnBuscar");
let btnLimpiar = document.getElementById("btnLimpiar");

let idUsuario = document.getElementById("idUsuario");
let totalUsuarios = document.getElementById("totalUsuarios");
let usuarios = document.getElementById("usuarios");
let mensaje = document.getElementById("mensaje");
let tituloFormulario = document.getElementById("tituloFormulario");

// Variables
let listaUsuarios = [];
let usuarioEditar = null;
let siguienteId = 11;


// EVENTOS

btnCargar.addEventListener("click", cargarUsuarios);

btnBuscar.addEventListener("click", () => {

    if (idUsuario.value.trim() === "") {  // valida q se ingrese un id 
        mostrarMensaje("Ingrese un ID", "error");
        return;
    }

    let resultado = listaUsuarios.filter(usuario =>     //busca el usuario mediante filter 
        usuario.id === Number(idUsuario.value)  //se valida el id con el campo ingresado 
    );

    mostrarUsuarios(resultado);

    if (resultado.length === 0) {                     //si el arreglo de resultado es 0, significa q no se encontro el usuario
        mostrarMensaje("Usuario no encontrado", "error");
    } else {
        mostrarMensaje("Usuario encontrado", "exito");
    }
});

btnLimpiar.addEventListener("click", () => {
    idUsuario.value = "";                   //limpia el campo de busqueda 
    mostrarUsuarios(listaUsuarios);
    mostrarMensaje("Búsqueda eliminada", "exito");
});

btnCancelar.addEventListener("click", limpiarFormulario);   //se limpia el formulario 


// FORMULARIO

formRegistro.addEventListener("submit", evento => {

    evento.preventDefault();  //evita que se recargue la pagina al enviar el formulario y asi utiliizar fetch 

    let datos = {                  // aqui contiene la infomacion ingresada en el formulario
        name: nombre.value.trim(),
        email: correo.value.trim(),
        phone: telefono.value.trim()
    };

    if (datos.name === "" || datos.email === "" || datos.phone === "") {    //ninguno de los campos esta vacio 
        mostrarMensaje("Complete todos los campos", "error");
        return;
    }

    if (usuarioEditar === null) {
        crearUsuario(datos);
    } else {
        actualizarUsuario(datos);
    }
});


// READ - consultar usuarios

function cargarUsuarios() {

    mostrarMensaje("Cargando usuarios...", "");

    fetch(url)   // realizo la peticion a la API 
        .then(verificarRespuesta)     // verifica el estado HTTP, aqui convierte la respuesta de JSON a JS
        .then(datos => {      //aqui recibe los datos 

            listaUsuarios = datos;    // guarda todos los usuarios en el arreglo de listaUsuarios
            siguienteId = 11;

            mostrarUsuarios(listaUsuarios);
            limpiarFormulario();

            btnGuardar.disabled = false;    // sirve para desahabilitar los botones hasta q se carguen los usuarios
            btnBuscar.disabled = false;
            btnLimpiar.disabled = false;

            mostrarMensaje("Usuarios cargados correctamente", "exito");
        })
        .catch(error => {
            console.error(error);    // muestra el error en la consola del navegador
            mostrarMensaje("No fue posible cargar los usuarios", "error");
        });
}


// CREATE - crear usuario

function crearUsuario(datos) {

    fetch(url, {
        method: "POST",    //porq se quiere crear un nuevo usuario 
        headers: {
            "Content-Type": "application/json"    // se informa a la API q se enviara un JSON 
        },
        body: JSON.stringify(datos)     //body es el cuerpo de la peticion http, se coloca los datos q se quiere enciar a la API 
    })
        .then(verificarRespuesta)
        .then(nuevoUsuario => {     //

            nuevoUsuario.id = siguienteId;   
            siguienteId++;

            nuevoUsuario.local = true;   // permite diferenciar los usuarios de la API de los creados

            listaUsuarios.push(nuevoUsuario);   // lo agrega 

            mostrarUsuarios(listaUsuarios);   // se actualiza la tabla 
            limpiarFormulario();

            mostrarMensaje("Usuario creado correctamente", "exito");
        })
        .catch(error => {
            console.error(error);
            mostrarMensaje("Error al crear el usuario", "error");
        });
}


// cargar los datos en el formulario

function editarUsuario(usuario) {

    usuarioEditar = usuario;

    nombre.value = usuario.name;
    correo.value = usuario.email;
    telefono.value = usuario.phone;

    tituloFormulario.textContent = "Editar usuario";
    btnGuardar.textContent = "Actualizar usuario";
    btnCancelar.hidden = false;
}


// UPDATE - actualizar usuario

function actualizarUsuario(datos) {

    let usuario = usuarioEditar;

    // los usuarios nuevos solo existen localmente
    if (usuario.local === true) {      // verifica si el usuario es local 
        guardarCambios(usuario, datos);  // se encarga de actualizar la info dentro de el arreglo local
        return;
    }

    fetch(url + "/" + usuario.id, {      //es el url mas el usuario el id q yo quiero modificar 
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    })
        .then(verificarRespuesta)
        .then(datosActualizados => {     //le devuelve a la API la info actualizada 
            guardarCambios(usuario, datosActualizados);    // modifica la info del arreglo y actualiza la tabla
        })
        .catch(error => {
            console.error(error);
            mostrarMensaje("Error al actualizar el usuario", "error");
        });
}


// guardar los cambios en la lista

function guardarCambios(usuario, datos) {

    usuario.name = datos.name;
    usuario.email = datos.email;
    usuario.phone = datos.phone;

    mostrarUsuarios(listaUsuarios);
    limpiarFormulario();

    mostrarMensaje("Usuario actualizado correctamente", "exito");
}


// DELETE - Eliminar usuario

function eliminarUsuario(usuario) {

    if (!confirm("¿Desea eliminar este usuario?")) {    // confirm muestra una ventana para confirmar si elimino 
        return;
    }

    // los usuarios nuevos solo existen localmente
    if (usuario.local === true) {
        quitarUsuario(usuario.id);    //se le envia el id del usuario q se va a eliminar 
        return;
    }

    fetch(url + "/" + usuario.id, {
        method: "DELETE"
    })
        .then(verificarRespuesta)
        .then(datos => {
            quitarUsuario(usuario.id);
        })
        .catch(error => {
            console.error(error);
            mostrarMensaje("Error al eliminar el usuario", "error");
        });
}


// Quitar usuario de la lista

function quitarUsuario(id) {

    listaUsuarios = listaUsuarios.filter(usuario => usuario.id !== id);

    mostrarUsuarios(listaUsuarios);
    limpiarFormulario();

    mostrarMensaje("Usuario eliminado correctamente", "exito");
}


// MOSTRAR USUARIOS EN LA TABLA

function mostrarUsuarios(datos) {

    usuarios.innerHTML = "";     // limpia la tabla, innerHTML elimina el contenido q se encuentra dentro del tbody, evita q los usaurios aparezcan duplicados 

    totalUsuarios.textContent = "Total de usuarios: " + datos.length;

    datos.forEach(usuario => {

        let fila = document.createElement("tr");    // este y los demas crear un elemento html desde js 

        let celdaId = document.createElement("td");
        celdaId.textContent = usuario.id;

        let celdaNombre = document.createElement("td");
        celdaNombre.textContent = usuario.name;

        let celdaCorreo = document.createElement("td");
        celdaCorreo.textContent = usuario.email;

        let celdaTelefono = document.createElement("td");
        celdaTelefono.textContent = usuario.phone;

        let celdaAcciones = document.createElement("td");

        // Botón editar
        let btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";

        btnEditar.addEventListener("click", () => {
            editarUsuario(usuario);
        });

        // Botón eliminar
        let btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.className = "eliminar";

        btnEliminar.addEventListener("click", () => {
            eliminarUsuario(usuario);
        });

        celdaAcciones.appendChild(btnEditar);    // appendChild permite agregar un elemento dentro de otro 
        celdaAcciones.appendChild(btnEliminar);

        fila.appendChild(celdaId);
        fila.appendChild(celdaNombre);
        fila.appendChild(celdaCorreo);
        fila.appendChild(celdaTelefono);
        fila.appendChild(celdaAcciones);

        usuarios.appendChild(fila);      //agrega la fila completa al tbody q se capturo 
    });
}


// FUNCIONES ADICIONALES

function limpiarFormulario() {

    formRegistro.reset();

    usuarioEditar = null;

    tituloFormulario.textContent = "Registrar usuario";
    btnGuardar.textContent = "Crear usuario";
    btnCancelar.hidden = true;
}


function mostrarMensaje(texto, tipo) {

    mensaje.textContent = texto;
    mensaje.className = tipo;
}


function verificarRespuesta(respuesta) {

    console.log("Estado HTTP:", respuesta.status);      // respuesta.status permite obtener el codigo de estado http q devuelve el srvidor 

    if (!respuesta.ok) {
        throw new Error("Error HTTP: " + respuesta.status);    // new Error crea un objeto de error y el throw lanza ese error e interrumpe la ejecucion 
    }

    return respuesta.json();    // si la peticion fue exitosa, se convierte de JSON a JS 
}
