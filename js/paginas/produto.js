// Detalhes do produto
function alternarComplemento(indice) {
  const lista = selecaoProduto.complementos;
  const posicao = lista.indexOf(indice);

  if (posicao > -1) lista.splice(posicao, 1);
  else lista.push(indice);
  renderizar(true);
}

function alterarQuantidadeSelecionada(variacao) {
  selecaoProduto.quantidade = Math.max(1, selecaoProduto.quantidade + variacao);
  renderizar(true);
}

function adicionarSelecaoAoCarrinho() {
  const complementos = [...selecaoProduto.complementos].sort((a, b) => a - b);
  adicionarAoCarrinho(selecaoProduto.id, complementos, selecaoProduto.quantidade);
}

function paginaProduto(id) {
  const produto = buscarProduto(id);
  if (!produto) return "<p>Produto não encontrado.</p>";

  if (selecaoProduto.id !== id) selecaoProduto = { id, quantidade: 1, complementos: [] };

  const precoComplementos = selecaoProduto.complementos.reduce(
    (soma, indice) => soma + produto.complementos[indice].preco, 0);
  const precoUnitario = precoNaUnidade(produto) + precoComplementos;

  const complementos = produto.complementos
    ? "<h3>Complementos</h3>" + produto.complementos.map((c, indice) => `
        <label class="opcao">
          <input type="checkbox" ${selecaoProduto.complementos.includes(indice) ? "checked" : ""}
                 onchange="alternarComplemento(${indice})">
          ${c.nome} (+${formatarReais(c.preco)})
        </label>`).join("")
    : "";

  const acao = estaDisponivel(produto)
    ? `<button class="botao verde" onclick="adicionarSelecaoAoCarrinho()">Adicionar ao carrinho</button>`
    : `<span class="erro">Indisponível na unidade selecionada</span>`;

  return `
    <a href="#cardapio">Voltar ao cardápio</a>
    <div class="duas-colunas" style="margin-top: 12px">
      <div class="cartao">${montarImagemPrato(produto, "imagem-grande")}</div>
      <div>
        <h1>${produto.nome}</h1>
        <p>${produto.descricao}</p>
        <div class="preco" style="font-size: 1.6rem">${formatarReais(precoUnitario)}</div>
        ${complementos}
        <p class="seletor-quantidade">
          <button onclick="alterarQuantidadeSelecionada(-1)">−</button>
          <b>${selecaoProduto.quantidade}</b>
          <button onclick="alterarQuantidadeSelecionada(1)">+</button>
        </p>
        <br>${acao}
      </div>
    </div>`;
}
