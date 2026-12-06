
# Directorio de usuarios - CRUD con API REST

Aplicación desarrollada para la asignatura de Programación Web utilizando HTML, CSS y JavaScript nativo. Consume la API REST pública JSONPlaceholder mediante fetch() e implementa las cuatro operaciones CRUD.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- API REST JSONPlaceholder
- Docker y Nginx
- Git y GitHub

## API utilizada

https://jsonplaceholder.typicode.com/users

## Operaciones CRUD

| Operación | Método HTTP | Ruta |
|-----------|-------------|------|
| Consultar | GET | /users |
| Crear | POST | /users |
| Actualizar | PATCH | /users/1 |
| Eliminar | DELETE | /users/4 |

## Funcionalidades

- Consultar usuarios de la API REST.
- Registrar nuevos usuarios.
- Buscar usuarios por ID.
- Actualizar los datos de un usuario.
- Eliminar usuarios con confirmación previa.
- Mostrar mensajes de éxito y error.
- Actualizar la tabla mediante la manipulación del DOM sin recargar la página.

## Ejecución local

Abrir la carpeta del proyecto en Visual Studio Code y ejecutar el archivo index.html mediante Live Server.

## Ejecución con Docker

Construir la imagen:

```bash
docker build -t directorio-crud .
```

Crear y ejecutar el contenedor:

```bash
docker run -d --name directorio-crud -p 4242:80 directorio-crud
```

Verificar el contenedor:

```bash
docker ps
```

Abrir la aplicación en el navegador:

http://localhost:4242

Para detener el contenedor:

```bash
docker stop directorio-crud
```

Para volver a iniciarlo:

```bash
docker start directorio-crud
```

## Docker Hub

La imagen se encuentra publicada en:

https://hub.docker.com/r/ejacome9/directorio-crud

Descargar la imagen:

```bash
docker pull ejacome9/directorio-crud:1.0
```

Ejecutar la imagen descargada, utilizando un puerto diferente si el 4242 está ocupado:

```bash
docker run -d --name crud-descargado -p 4243:80 ejacome9/directorio-crud:1.0
```

Abrir http://localhost:4243

## Pruebas de funcionamiento

Para verificar las peticiones HTTP se utilizaron las herramientas de desarrollo del navegador (F12), especialmente Console y Network.

| Prueba | Método | Estado HTTP obtenido |
|--------|--------|----------------------|
| Consultar usuarios | GET | 200 OK |
| Crear usuario | POST | 201 Created |
| Actualizar usuario | PATCH | 200 OK |
| Eliminar usuario | DELETE | 200 OK |

También se realizó una prueba sin conexión a Internet para comprobar el manejo de errores mediante catch().

## Consideraciones

JSONPlaceholder es una API de pruebas que simula las operaciones de creación, actualización y eliminación, pero no almacena permanentemente los cambios.

Por esta razón, se utiliza un arreglo local para conservar temporalmente los registros y actualizar la interfaz.

Los cambios se pierden al recargar la página o consultar nuevamente los datos originales de la API.

Se requiere conexión a Internet para consumir la API REST.

## Repositorio GitHub

https://github.com/EmaPinea/DirectorioCRUD

## Autor

Emanuel Alejandro Jácome Pineda

Universidad de las Fuerzas Armadas - ESPE

Ingeniería en Software

Programación Web - 2026
