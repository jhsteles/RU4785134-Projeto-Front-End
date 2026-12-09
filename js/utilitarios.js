// Funções utilitárias

function porId(id) {
  return document.getElementById(id);
}

function formatarReais(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

function buscarProduto(id) {
  return PRODUTOS.find((produto) => produto.id === id);
}

function precoNaUnidade(produto) {
  const precoEspecial = produto.precosPorUnidade && produto.precosPorUnidade[estado.unidade];
  return precoEspecial || produto.preco;
}

function estaDisponivel(produto) {
  return !(produto.indisponivelEm || []).includes(estado.unidade);
}
