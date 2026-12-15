# Gestion de Estudiantes

Aplicacion web completa con Spring Boot, React, MySQL y JWT.

## Backend

Desde `backend`:

```powershell
.\mvnw.cmd spring-boot:run
```

El backend se ejecuta en `http://localhost:8080`.

## Frontend

Desde `frontend`:

```powershell
npm install
npm run dev
```

El frontend se ejecuta en `http://localhost:5173`.

## MySQL

Ejecute:

```sql
CREATE DATABASE IF NOT EXISTS gestion_estudiantes;
```

Configure las variables `DB_USERNAME`, `DB_PASSWORD` y `JWT_SECRET` antes de iniciar el backend.

En Windows, las variables ya pueden configurarse así:

```powershell
$env:DB_USERNAME="henry"
$env:DB_PASSWORD="clancito548"
$env:JWT_SECRET="una-clave-jwt-larga-y-segura"
```
