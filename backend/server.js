require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Importações oficiais
const authRoutes = require('./routes/authRoutes');
const produtoModulo = require('./routes/produtoRoute'); // Mudamos o nome aqui para desatar o nó

// FORÇANDO A EXTRAÇÃO DO ROTEADOR NATIVO DO EXPRESS
const produtoRoute = (produtoModulo && produtoModulo.router) ? produtoModulo.router : produtoModulo;

console.log('Tipo do authRoutes:', typeof authRoutes);
console.log('Tipo final do produtoRoute:', typeof produtoRoute);

const app = express();

// Middlewares obrigatórios
app.use(cors());
app.use(express.json());

// Conexão com o Banco de Dados MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/megamix_store')
    .then(() => console.log('Conectado ao MongoDB via Mongoose (Módulos Autenticação + CRUD)! 🚀'))
    .catch(err => console.error('Erro ao conectar ao MongoDB:', err));

// Definição Oficial de Rotas
app.use('/api/auth', authRoutes);
app.use('/api/produtos', produtoRoute);

// Inicialização do Servidor
const PORT = process.env.PORT || 5000;

app.use((req, res) => res.status(404).json({ erro: "Rota não encontrada no escopo do servidor." }));

app.listen(PORT, () => {
    console.log(`Servidor da Megamix-store rodando na porta ${PORT}`);
});