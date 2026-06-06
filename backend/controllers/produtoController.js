const Produto = require('../models/Produto');

const criarProduto = async (req, res) => {
    try {
        const { nome, preco, categoria, imagemUrl, descricao } = req.body;
        const novoProduto = new Produto({ nome, preco, categoria, imagemUrl, descricao });
        await novoProduto.save();
        res.status(201).json({ mensagem: "Produto cadastrado! 📦", produto: novoProduto });
    } catch (error) {
        res.status(500).json({ erro: "Erro ao criar produto." });
    }
};

const listarProdutos = async (req, res) => {
    try {
        const produtos = await Produto.find();
        res.json(produtos);
    } catch (error) {
        res.status(500).json({ erro: "Erro ao buscar produtos." });
    }
};

const atualizarProduto = async (req, res) => {
    try {
        const produtoAtualizado = await Produto.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ mensagem: "Produto atualizado! ✏️", produto: produtoAtualizado });
    } catch (error) {
        res.status(500).json({ erro: "Erro ao atualizar." });
    }
};

const deletarProduto = async (req, res) => {
    try {
        await Produto.findByIdAndDelete(req.params.id);
        res.json({ mensagem: "Produto removido! 🗑️" });
    } catch (error) {
        res.status(500).json({ erro: "Erro ao deletar." });
    }
};

module.exports = { criarProduto, listarProdutos, atualizarProduto, deletarProduto };