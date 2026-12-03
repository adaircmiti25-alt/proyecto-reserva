const { Sequelize } = require('sequelize');

const conexion = new Sequelize('bd_usuarios', '4CAkUeAEsu6dFan.root', 'c20Lz4pihn3b8tQI', {
    host: 'gateway01.us-west-2.prod.aws.tidbcloud.com',
    port: 4000,
    dialect: 'mysql',
    dialectOptions: {
        ssl: {
            minVersion: 'TLSv1.2',
            rejectUnauthorized: true
        }
    },
    logging: false
});

conexion.authenticate()
    .then(() => console.log('Conectado a la base de datos'))
    .catch(err => console.error('Error de conexion:', err));

module.exports = conexion;