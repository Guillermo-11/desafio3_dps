const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const JWT_SECRET = 'TU_SECRETO_SUPER_SEGURO';
const TOKEN_EXPIRY = '2h';

const userDB = { username: 'Admin', password: '1234Pass' };

let productos = [
  { id: 'P001', nombre: 'Cafetera Espresso', cantidad: 12 },
  { id: 'P002', nombre: 'Altavoz Bluetooth', cantidad: 5 },
  { id: 'P003', nombre: 'Taza de Cerámica', cantidad: 50 }
];

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ error: 'Token no proporcionado' });
  const token = authHeader.split(' ')[1];

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido' });
    }
    req.user = user;
    next();
  });
}

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === userDB.username && password === userDB.password) {
    const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
    return res.json({ token });
  }
  res.status(401).json({ error: 'Credenciales inválidas' });
});

app.get('/productos', authenticateToken, (req, res) => res.json(productos));

app.get('/productos/:id', authenticateToken, (req, res) => {
  const prod = productos.find(p => p.id === req.params.id);
  if (!prod) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(prod);
});

app.put('/productos/:id', authenticateToken, (req, res) => {
  const { cantidad } = req.body;
  const prodIndex = productos.findIndex(p => p.id === req.params.id);
  if (prodIndex === -1) return res.status(404).json({ error: 'Producto no encontrado' });
  if (typeof cantidad !== 'number' || !Number.isInteger(cantidad)) {
    return res.status(400).json({ error: 'La cantidad debe ser un entero' });
  }
  if (cantidad < 0) {
    return res.status(400).json({ error: 'La cantidad no puede ser negativa' });
  }
  productos[prodIndex].cantidad = cantidad;
  res.json(productos[prodIndex]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API escuchando en http://localhost:${PORT}`));
