// Regras do carrinho
function detalharItem(chave) {
  const [idProduto, indices] = chave.split("|");
  const produto = buscarProduto(idProduto);
  const complementos = indices ? indices.split(",").map((i) => produto.complementos[i]) : [];
  const totalComplementos = complementos.reduce((soma, c) => soma + c.preco, 0);

  return {
    produto,
    complementos,
    precoUnitario: precoNaUnidade(produto) + totalComplementos,
    quantidade: estado.carrinho[chave],
  };
}

function calcularSubtotal() {
  return Object.keys(estado.carrinho).reduce((soma, chave) => {
    const item = detalharItem(chave);
    return soma + item.precoUnitario * item.quantidade;
  }, 0);
}

function contarItens() {
  return Object.values(estado.carrinho).reduce((soma, quantidade) => soma + quantidade, 0);
}

function calcularTaxaEntrega() {
  const entrega = estado.modalidade === "entrega" && estado.unidade;
  return entrega ? UNIDADES[estado.unidade].taxaEntrega : 0;
}

function adicionarAoCarrinho(idProduto, complementos = [], quantidade = 1) {
  const sufixo = complementos.length ? "|" + complementos.join(",") : "";
  const chave = idProduto + sufixo;

  estado.carrinho[chave] = (estado.carrinho[chave] || 0) + quantidade;
  salvarEstado();
  atualizarCabecalho();
  mostrarAviso("Adicionado ao carrinho");
}

function alterarQuantidade(chave, variacao) {
  estado.carrinho[chave] += variacao;
  if (estado.carrinho[chave] <= 0) delete estado.carrinho[chave];
  salvarEstado();
  atualizarCabecalho();
  renderizar(true);
}

function removerItem(chave) {
  delete estado.carrinho[chave];
  salvarEstado();
  atualizarCabecalho();
  renderizar(true);
}
