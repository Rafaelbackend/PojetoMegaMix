const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const cadastrar = async (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        if (!nome || !email || !senha) return res.status(400).json({ erro: "Campos obrigatórios ausentes." });

        const usuarioExiste = await Usuario.findOne({ email: email.toLowerCase().trim() });
        if (usuarioExiste) return res.status(400).json({ erro: "Este e-mail já está em uso." });

        const salt = await bcrypt.genSalt(10);
        const senhaCripto = await bcrypt.hash(senha, salt);

        const novoUsuario = new Usuario({ nome, email: email.toLowerCase().trim(), senha: senhaCripto });
        await novoUsuario.save();
        res.status(201).json({ mensagem: "Usuário cadastrado com sucesso! 🎉" });
    } catch (error) {
        res.status(500).json({ erro: "Erro no cadastro." });
    }
};

const login = async (req, res) => {
    try {
        const { email, senha } = req.body;
        const usuario = await Usuario.findOne({ email: email.toLowerCase().trim() });
        if (!usuario) return res.status(400).json({ erro: "Credenciais inválidas." });

        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        if (!senhaValida) return res.status(400).json({ erro: "Credenciais inválidas." });

        const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET || 'chave_secreta', { expiresIn: '1h' });
        res.json({ token, mensagem: "Autenticado com sucesso!" });
    } catch (error) {
        res.status(500).json({ erro: "Erro no login." });
    }
};

module.exports = { cadastrar, login };