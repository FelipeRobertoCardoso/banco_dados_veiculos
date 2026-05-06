const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Veiculo = db.define('veiculos', {
    codVeiculo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING(45),
        allowNull: false
    },
    marca: {
        type: DataTypes.STRING(45),
        allowNull: false
    },
    categoria: {
        type: DataTypes.STRING(45),
        allowNull:false
    },
    ano:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    preco_fabrica: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    preco_venda: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
},  {
    timestamps: false
})

module.exports = Veiculo