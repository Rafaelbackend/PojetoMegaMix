const mongoose = require('mongoose');

const SchemaProduto = new mongoose.Schema({
    nome: { type: String, required: true },
    preco: { type: Number, required: true },
    categoria: { type: String, required: true }, // Ex: "Doces", "Avon", "Cama"
    imagemUrl: { type: String, default: "" },   // Link ou nome da imagem do produto
    descricao: { type: String }
});

module.exports = mongoose.model('Produto', SchemaProduto);