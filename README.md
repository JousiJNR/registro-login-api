# 📌 Registro/Login API – Node.js + Express

Este proyecto implementa un servicio web RESTful básico que permite registrar e iniciar sesión de usuarios utilizando `Node.js`, `Express.js` y almacenamiento local con archivos JSON.

---

## 🚀 Tecnologías utilizadas

- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [Postman](https://www.postman.com/) (para pruebas)
- `fs` (módulo File System de Node.js para leer/escribir el archivo `users.json`)

---

## 📁 Estructura del proyecto

registro-login-api/
├── index.js # Código principal del servidor
├── users.json # Archivo donde se almacenan los usuarios
├── package.json # Archivo de configuración de Node.js
├── README.md # Documentación del proyecto


---

## ✨ Funcionalidades

### 🔐 Registro de usuario

**Ruta:** `/register`  
**Método:** `POST`  
**Body esperado (JSON):**
```json
{
  "username": "ejemplo123",
  "email": "usuario@correo.com",
  "password": "contraseña"
}
Respuestas:

✅ 201 Created – Usuario registrado exitosamente.

⚠️ 400 Bad Request – Faltan campos obligatorios.

🚫 409 Conflict – El usuario (por correo) ya existe.

🔓 Inicio de sesión
Ruta: /login
Método: POST
Body esperado (JSON):

json
Copiar
Editar
{
  "email": "usuario@correo.com",
  "password": "contraseña"
}
Respuestas:

✅ 200 OK – Autenticación satisfactoria.

❌ 400 o 401 – Datos incorrectos o usuario no encontrado.

🛠️ Instrucciones de uso
1. Clonar el repositorio
bash
Copiar
Editar
git clone https://github.com/JousiJNR/registro-login-api.git
cd registro-login-api
2. Instalar dependencias
bash
Copiar
Editar
npm install
3. Ejecutar la API
bash
Copiar
Editar
node index.js
El servidor quedará escuchando en http://localhost:3000.

4. Probar en Postman
POST a http://localhost:3000/register con JSON en el body.

POST a http://localhost:3000/login para iniciar sesión.

🧑‍💻 Autor
Jose Juez
Repositorio GitHub: @JousiJNR

📄 Licencia
Proyecto educativo para el programa ADSO – SENA 2025.
Uso libre con fines académicos.

---
