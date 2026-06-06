# 🛒 MegaMix Store - E-commerce

Este é um projeto completo de um e-commerce desenvolvido como parte da avaliação de Programação Web. A aplicação simula uma loja virtual com catálogo de produtos estruturado, sistema de autenticação e banco de dados na nuvem.

## 🛠️ Tecnologias Utilizadas

- **Front-end:** HTML5 semântico, CSS3 (layout responsivo com Flexbox/Grid) e JavaScript assíncrono (Consumo de API via Fetch/DOM).
- **Back-end:** Node.js, Express (Criação de API REST baseada em MVC), JWT (Autenticação de usuários) e Bcrypt.js (Criptografia de senhas).
- **Banco de Dados:** MongoDB com modelagem e persistência via Mongoose.

## Como Rodar o Projeto Localmente

### 1. Pré-requisitos
Certifique-se de ter o **Node.js** instalado na máquina.

### 2. Configuração do Back-end
Navegue até a pasta do servidor e instale as dependências:
```bash
cd backend
npm install
```

Inicie o servidor de desenvolvimento:
```bash
node server.js
```
O servidor iniciará na porta `5000` e efetuará a conexão automática com a nuvem do MongoDB.

### 3. Configuração do Front-end
Para testar a interface de forma estável e evitar bloqueios de segurança do navegador, abra o arquivo `frontend/index.html` ou `frontend/indexdoces.html` utilizando a extensão **Live Server** do VS Code na porta `5500`.

## 🔒 Endpoints da API Criados
- `POST /api/auth/cadastro - Cadastro de novos usuários/administradores com hash de senha.
- `POST /api/auth/login - Autenticação de credenciais com retorno de Token JWT.
- `GET /api/produtos` - Listagem do catálogo completo da loja (Pública).
- `POST /api/produtos` - Cadastro de novos itens (Protegida por Token de Admin).
- `PUT /api/produtos/:id` - Atualização de informações de estoque/preço (Protegida).
- `DELETE /api/produtos/:id` - Remoção definitiva de produtos do catálogo (Protegida).

## 🔒 Endpoints da API Criados

### Autenticação (`/api/auth`)
- `POST /api/auth/cadastro` - Cadastro de novos usuários/administradores com hash de senha.
- `POST /api/auth/login` - Autenticação de credenciais com retorno de Token JWT.

### Catálogo de Produtos (`/api/produtos`)
- `GET /api/produtos` - Listagem do catálogo completo para a vitrine (Pública).
- `POST /api/produtos` - Cadastro de novos itens via Painel Administrativo.
- `PUT /api/produtos/:id` - Atualização de informações de produtos no banco.
- `DELETE /api/produtos/:id` - Remoção definitiva de produtos do catálogo.