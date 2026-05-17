const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const dbConfig = {
  host: process.env.DB_HOST || 'database',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'cvdb',
};

let db;

function connectWithRetry() {
  console.log('Intentando conectar a MySQL...');
  db = mysql.createConnection(dbConfig);

  db.connect((err) => {
    if (err) {
      console.error('Error al conectar a MySQL:', err.message);
      console.log('Reintentando en 5 segundos...');
      setTimeout(connectWithRetry, 5000);
    } else {
      console.log('Conectado exitosamente a MySQL');
    }
  });

  db.on('error', (err) => {
    console.error('Error de MySQL:', err);
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
      connectWithRetry();
    } else {
      throw err;
    }
  });
}

connectWithRetry();

app.get('/cv', (req, res) => {
  const query = `
    SELECT 
      p.id, p.nombre, p.apellido, p.ciudad, p.foto,
      f.titulo, f.institucion, f.anio
    FROM persona p
    LEFT JOIN formacion f ON f.persona_id = p.id
    WHERE p.id = 1
    ORDER BY f.id ASC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error('Error en query:', err);
      return res.status(500).json({ error: 'Error al obtener datos' });
    }

    if (!results || results.length === 0) {
      return res.status(404).json({ error: 'No se encontraron datos' });
    }

    const persona = {
      id: results[0].id,
      nombre: results[0].nombre,
      apellido: results[0].apellido,
      ciudad: results[0].ciudad,
      foto: results[0].foto,
      formacion: results
        .filter((r) => r.titulo)
        .map((r) => ({
          titulo: r.titulo,
          institucion: r.institucion,
          anio: r.anio,
        })),
    };

    res.json(persona);
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend corriendo en el puerto ${PORT}`);
});
