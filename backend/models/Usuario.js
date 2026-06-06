const mongoose = require('mongoose');

const SchemaUsuario = new mongoose.Schema({
    nome: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    senha: { type: String, required: true }
});

module.exports = mongoose.model('Usuario', SchemaUsuario);