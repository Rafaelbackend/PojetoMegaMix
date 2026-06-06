const URL_API = "http://127.0.0";

async function carregarDoces() {
    try {
        const resposta = await fetch(URL_API);
        const produtos = await resposta.json();

        // Remove a mensagem de carregamento
        document.getElementById("loading").style.display = "none";

        const container = document.getElementById("lista-doces");
        container.innerHTML = "";

        // Se o banco retornar vazio, força o produto direto via código para destravar a tela
        if (produtos.length === 0) {
            container.innerHTML = `
                <article class="product-item">
                    <h3>Bolo de Copo Premium</h3>
                    <p class="price">R$ 10.00</p>
                    <figure><img src="bolocopo.jpg" alt="Bolo de copo"></figure>
                </article>
            `;
            return;
        }

        // Se houver produtos no banco, renderiza dinamicamente na tela
        produtos.forEach(produto => {
            const artigo = document.createElement("article");
            artigo.className = "product-item";
            artigo.innerHTML = `
                <h3>${produto.nome}</h3>
                <p class="price">R$ ${Number(produto.preco).toFixed(2)}</p>
                <figure><img src="${produto.imagemUrl}" alt="${produto.nome}"></figure>
            `;
            container.appendChild(artigo);
        });

    } catch (error) {
        console.error("Erro na requisição:", error);
        document.getElementById("loading").innerText = "⚠️ Erro ao carregar dados do servidor.";
    }
}

document.addEventListener("DOMContentLoaded", carregarDoces);
