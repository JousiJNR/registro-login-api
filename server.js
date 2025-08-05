// Importa Express
const { isUtf8 } = require("buffer");
const express = require("express");

// Importa el módulo para leer y escribir archivos
const fs = require("fs");

// Crea la app de Express
const app = express();

// Define el puerto
const PORT = 3000;

// Permite recibir datos JSON en las peticiones
app.use(express.json());

//Registro de usuario
app.post("/register", (req, res) => {
    const { username, email, password } = req.body;
  // Validamos que se envíen ambos campos
    if (!username || !email || !password) {
        return res.status(400).json({ message: "Todos los campos son requeridos"});
    }
    

    // Leer archivo de usuarios
    let users = [];

    if (fs.existsSync("users.json")) {
        const data = (fs.readFileSync("users.json", "utf8"));
        users = JSON.parse(data);
    }

    //Verificar si el usuario ya existe
    const userExists = users.some(user => user.email === email);

    if (userExists) {
        return res.status(409).json({ message: "El usuario ya existe"});
    }

    const newUser = { username, email, password };
    // Agregar nuevo usuario
    users.push({ username, email, password});

    //Guardar en el archivo 
    fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

    //Respuesta Satisfactoria
    res.status(201).json({ message: "Usuario registrado exitosamente"});
});

//Inicio de sesión
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Validamos que se envíen ambos campos
  if (!username || !password) {
    return res.status(400).json({ message: "Usuario y contraseña requeridos" });
  }

  // Verificamos si existe el archivo de usuarios
  if (!fs.existsSync("users.json")) {
    return res.status(401).json({ message: "Autenticación fallida" });
  }

  // Leer y parsear archivo
  const data = fs.readFileSync("users.json");
  const users = JSON.parse(data);

  // Buscar coincidencia exacta de usuario y contraseña
  const user = users.find((u) => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ message: "Error en la autenticación" });
  }

  // Éxito
  res.status(200).json({ message: "Autenticación satisfactoria" });
});



// Incio de sesion con correo
app.post('/login', (req, res) => {
  const { email, password } = req.body;
//Si no detecta datos, se solicitan
  if (!email || !password) {
    return res.status(400).json({ message: 'Se requiere email y contraseña.' });
  }

  //Si no sincroniza con datos existentes
  if (!fs.existsSync('users.json')) {
    return res.status(400).json({ message: 'No hay usuarios registrados aún.' });
  }

  const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
  const user = users.find(user => user.email === email);

  // Si no encuentra el usuario
  if (!user) {
    return res.status(404).json({ message: 'Usuario no encontrado.' });
  }

//Si no corresponde la contraseña
  if (user.password !== password) {
    return res.status(401).json({ message: 'Contraseña incorrecta.' });
  }
// Si todos los datos son correctos, se valida exitosamente
  return res.status(200).json({ 
    message: 'Inicio de sesión exitoso.', 
    user: { 
        username: user.username,
         email: user.email 
        } 
    });
});



// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});