const { Sequelize } = require('sequelize')
const db = new Sequelize('bd_veiculos','root', 'senai', {
    host: 'localhost',
    dialect: 'mysql',
    port: 3306
})

module.exports = db