require('dotenv').config({ quiet: true });

const express = require('express');
const cors = require('cors');
const sequelize = require('./conexion/db');

require('./modelos/asociaciones');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/', require('./routes/usuarios'));
app.use('/peliculas', require('./routes/peliculas'));
app.use('/resenas', require('./routes/resenas'));
app.use('/api/favoritos', require('./routes/favoritos'));
app.use('/api/carrito', require('./routes/carrito'));
app.use('/api/rentas', require('./routes/rentas'));

app.get('/', (req, res) => {
    res.send('API de peliculas funcionando exitosamente');
});

sequelize.authenticate()
    .then(() => {
        console.log('Conexion a MySQL exitosa');
    })
    .catch(error => {
        console.log('Error de conexion:', error);
    })
    
app.listen(3001, () => {
    console.log('Servidor en puerto 3001');
});