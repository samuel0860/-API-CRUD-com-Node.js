const { DataTypes } = require('sequelize');

const { sequelize } = require('../config/database');

const Produto = sequelize.define('Produto', {

  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  nome: { type: DataTypes.STRING, allowNull: false },
  preco: { type: DataTypes.DOUBLE, allowNull: false },
  descricao: { type: DataTypes.TEXT, allowNull: false }
},
 { tableName: 'produtos', timestamps: true });
module.exports = Produto;