# Directorio de usuarios — CRUD con API REST

Aplicación de Programación Web con HTML, CSS y JavaScript nativo. Consume `https://jsonplaceholder.typicode.com/users` mediante `fetch()`.

## Ejecutar

En VS Code abre la carpeta y ejecuta `index.html` con Live Server. Alternativamente, con Python instalado, ejecuta `python -m http.server 8000` y abre http://localhost:8000.

Con Docker Desktop iniciado:

```bash
docker build -t directorio-crud .
docker run --rm -d --name directorio-crud -p 8080:80 directorio-crud
```

Abre http://localhost:8080. Para detener el contenedor: `docker stop directorio-crud`.

## Operaciones

| Operación | Método | Ruta |
|---|---|---|
| Consultar | GET | /users |
| Crear | POST | /users |
| Actualizar | PATCH | /users/1 |
| Eliminar | DELETE | /users/2 |

La búsqueda por ID filtra el arreglo local. Se usa un arreglo en memoria para reflejar las operaciones simuladas sin recargar la página. Los usuarios creados reciben un ID local único y se pueden modificar o eliminar localmente, porque el servidor no los conserva. Para verificar PATCH y DELETE reales en Network, utiliza registros originales (por ejemplo IDs 1 y 2). Volver a cargar desde la API o recargar la página descarta los cambios de la sesión.

## Evidencias

1. Abre DevTools (F12), pestaña Network, filtro Fetch/XHR.
2. Carga usuarios: GET, respuesta esperada 200.
3. Crea un usuario de prueba: POST, respuesta esperada 201.
4. Edita el usuario original ID 1: PATCH, respuesta esperada 200.
5. Elimina el usuario original ID 2: DELETE, respuesta esperada 200.
6. Registra las respuestas reales y toma capturas de la aplicación, Headers, Payload (POST/PATCH), Response y Console. Si aparece OPTIONS, es una solicitud previa de CORS.
7. Prueba una desconexión mediante Network > Offline y restaura Online después; registra el mensaje de error real.

## GitHub

Crea un repositorio vacío y copia su URL HTTPS. En la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Implementar CRUD de usuarios con API REST y Docker"
git branch -M main
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```

Reemplaza `URL_DE_TU_REPOSITORIO` por la URL real. No se requiere instalar dependencias JavaScript. Se necesita conexión a Internet para consumir la API.
