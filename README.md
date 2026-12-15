# Henry Huayta Hinojosa - Parcial Final DAW

<div align="center">

## Sistema de Gestión de Estudiantes

Aplicación web full stack para autenticar usuarios y administrar estudiantes.

**Spring Boot · Spring Security · JWT · MySQL · React · Vite · Axios**

</div>

---

## Tabla de contenidos

- [Descripción](#descripción)
- [Infraestructura del proyecto](#infraestructura-del-proyecto)
- [Tecnologías](#tecnologías)
- [Pregunta 2: modelo de datos y persistencia](#pregunta-2-modelo-de-datos-y-persistencia)
- [Pregunta 3: API REST y CRUD](#pregunta-3-api-rest-y-crud-de-estudiantes)
- [Pregunta 4: aplicación frontend](#pregunta-4-aplicación-frontend)
- [Pregunta 5: integración y ejecución](#pregunta-5-integración-y-ejecución)
- [Autenticación y seguridad](#autenticación-y-seguridad)

---

## Descripción

El sistema permite iniciar sesión y gestionar estudiantes desde una interfaz web. Los datos se guardan en MySQL y las operaciones de estudiantes se exponen mediante una API REST protegida con JWT.

## Infraestructura del proyecto

```text
aplicaci-n_web_completa/
├── backend/
│   ├── .mvn/wrapper/       # Configuración de Maven Wrapper
│   ├── src/main/java/      # Controladores, servicios, entidades y seguridad
│   ├── src/main/resources/ # Configuración de Spring Boot
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── api.js          # Cliente Axios y envío del JWT
│   │   ├── App.jsx         # Inicio de sesión y CRUD
│   │   └── styles.css      # Estilos responsive
│   ├── index.html
│   └── package.json
├── database.sql
└── README.md
```

El backend sigue una estructura por capas:

- **model:** entidades `Usuario` y `Estudiante`.
- **repository:** acceso a datos con Spring Data JPA.
- **service:** autenticación y reglas del CRUD.
- **controller:** endpoints REST.
- **security:** generación, lectura y validación de JWT.
- **config:** configuración de Spring Security y CORS.

## Tecnologías

| Componente | Tecnología |
|---|---|
| Backend | Java 17+, Spring Boot 3, Maven |
| Persistencia | Spring Data JPA, Hibernate y MySQL 8 |
| Seguridad | Spring Security, JWT y BCrypt |
| Frontend | React, Vite, JavaScript, HTML y CSS |
| Comunicación | Axios y API REST |

---

## Pregunta 2: modelo de datos y persistencia

### Base de datos

La aplicación utiliza la base de datos `gestion_estudiantes` en `localhost:3306`. El script [`database.sql`](./database.sql) contiene el comando inicial:

```sql
CREATE DATABASE IF NOT EXISTS gestion_estudiantes
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

Las credenciales se configuran mediante las variables de entorno `DB_USERNAME` y `DB_PASSWORD`; no se guardan en el repositorio. Hibernate mantiene el esquema con `spring.jpa.hibernate.ddl-auto=update`, y MySQL conserva los registros al reiniciar el backend.

### Tabla `estudiantes`

La tabla se genera a partir de la entidad `Estudiante` y contiene exactamente estos siete campos:

| Columna | Tipo SQL | Descripción |
|---|---|---|
| `id` | `BIGINT`, autoincremental | Clave primaria |
| `codigo` | `VARCHAR(255)` | Código del estudiante |
| `dni` | `VARCHAR(255)` | Documento de identidad |
| `nombres` | `VARCHAR(255)` | Nombres |
| `apellidos` | `VARCHAR(255)` | Apellidos |
| `correo_electronico` | `VARCHAR(255)` | Correo electrónico |
| `carrera_profesional` | `VARCHAR(255)` | Carrera profesional |

Los campos de datos son obligatorios. En Java, los dos últimos nombres se representan como `correoElectronico` y `carreraProfesional`; Hibernate aplica la conversión a nombres SQL.

### Tabla `usuarios`

La tabla de autenticación también se crea automáticamente:

| Columna | Tipo SQL | Descripción |
|---|---|---|
| `id` | `BIGINT`, autoincremental | Clave primaria |
| `nombre` | `VARCHAR(255)` | Nombre del usuario |
| `correo` | `VARCHAR(255)`, único | Correo para iniciar sesión |
| `password` | `VARCHAR(255)` | Contraseña almacenada como hash BCrypt |

> **Configuración local:** crea la base con el SQL anterior y configura un usuario MySQL con permisos sobre `gestion_estudiantes`. No publiques contraseñas ni el valor de `JWT_SECRET`.

---

## Pregunta 3: API REST y CRUD de estudiantes

Base URL del backend: `http://localhost:8080`

Todas las rutas `/students` requieren un token válido en el encabezado:

```http
Authorization: Bearer <JWT>
```

| Método | Ruta | Acción | Respuesta habitual |
|---|---|---|---|
| `GET` | `/students` | Lista estudiantes desde MySQL | `200 OK` |
| `POST` | `/students` | Registra un estudiante | `201 Created` |
| `PUT` | `/students/{id}` | Actualiza los datos del estudiante | `200 OK` |
| `DELETE` | `/students/{id}` | Elimina el estudiante | `204 No Content` |

Los campos obligatorios para crear o actualizar son `codigo`, `dni`, `nombres`, `apellidos`, `correoElectronico` y `carreraProfesional`.

Ejemplo de cuerpo para `POST /students`:

```json
{
  "codigo": "2022100536B",
  "dni": "12345678",
  "nombres": "Nombre del estudiante",
  "apellidos": "Apellido del estudiante",
  "correoElectronico": "estudiante@ejemplo.com",
  "carreraProfesional": "Ingeniería de Sistemas"
}
```

Si el ID solicitado no existe, la API responde `404 Not Found`.

---

## Pregunta 4: aplicación frontend

El frontend se sirve en `http://localhost:5173` y contiene las interfaces solicitadas:

1. **Inicio de sesión:** correo, contraseña y mensaje ante credenciales incorrectas.
2. **Registro de estudiantes:** formulario con los seis campos obligatorios; tras guardar, limpia el formulario y actualiza la lista.
3. **Listado:** tabla con ID, datos del estudiante y acciones.
4. **Edición:** carga el registro seleccionado en el formulario y envía los cambios mediante `PUT`.
5. **Eliminación:** solicita confirmación, elimina mediante `DELETE` y actualiza la tabla.

La interfaz está diseñada para adaptarse a escritorio, tablet y celular. El token se guarda en `LocalStorage`; Axios lo añade a las solicitudes protegidas. Si la API responde `401` o `403`, se elimina el token local y se vuelve a la pantalla de inicio de sesión.

---

## Pregunta 5: integración y ejecución

### Requisitos previos

- Java 17 o superior.
- MySQL 8 iniciado.
- Node.js y npm.

Maven no necesita instalación global: el proyecto incluye Maven Wrapper.

### 1. Crear la base de datos

Ejecuta [`database.sql`](./database.sql) en MySQL Workbench o en el cliente MySQL.

### 2. Configurar el backend

Abre PowerShell en la carpeta `backend` y establece las variables para esa terminal. Sustituye el valor de ejemplo por la contraseña que configuraste para tu usuario MySQL y define un secreto JWT aleatorio de al menos 32 caracteres:

```powershell
$env:DB_USERNAME = "henry"
$env:DB_PASSWORD = "<contraseña-de-tu-usuario-MySQL>"
$env:JWT_SECRET = "<secreto-aleatorio-de-al-menos-32-caracteres>"
```

Inicia Spring Boot:

```powershell
.\mvnw.cmd spring-boot:run
```

El primer arranque puede tardar mientras Maven descarga dependencias. El backend quedará disponible en `http://localhost:8080`.

### 3. Ejecutar el frontend

En una segunda terminal, desde `frontend`:

```powershell
npm install
npm run dev
```

Abre `http://localhost:5173` en el navegador. CORS está configurado en el backend para permitir este origen.

---

## Autenticación y seguridad

El registro de usuarios está disponible solo mediante `POST /register`; no hay una pantalla adicional de registro.

| Método | Ruta | Acceso | Función |
|---|---|---|---|
| `POST` | `/register` | Público | Crea un usuario; valida campos y evita correos duplicados |
| `POST` | `/login` | Público | Verifica credenciales y devuelve un JWT |

Las contraseñas se cifran con BCrypt y no se incluyen en las respuestas. El token tiene expiración configurada y se valida mediante un filtro JWT antes de permitir el acceso a `/students`. Spring Security trabaja sin sesión de servidor y CORS permite el frontend local.

Ejemplo de solicitud de registro:

```json
{
  "nombre": "Nombre del usuario",
  "correo": "usuario@ejemplo.com",
  "password": "<contraseña-del-usuario>"
}
```

Después del registro, inicia sesión desde la pantalla web con ese correo y contraseña. El endpoint de inicio de sesión devuelve:

```json
{
  "token": "<JWT>"
}
```
