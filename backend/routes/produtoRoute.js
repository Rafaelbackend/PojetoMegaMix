const express = require('express');
const router = express.Router();
const produtoController = require('../controllers/produtoController');

// Mapeamento direto das rotas do CRUD
router.post('/', (req, res) => {
    produtoController.criarProduto(req, res);
});       

router.get('/', (req, res) => {
    produtoController.listarProdutos(req, res);
});      

router.put('/:id', (req, res) => {
    produtoController.atualizarProduto(req, res);
});  

router.delete('/:id', (req, res) => {
    produtoController.deletarProduto(req, res);
}); 

// FORÇANDO A EXPORTAÇÃO COMPLETA DA FUNÇÃO DO ROTEADOR
module.exports = router;