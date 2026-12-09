// Rotas
const ROTAS = {
  inicio: paginaInicio,
  unidade: paginaUnidade,
  cardapio: paginaCardapio,
  carrinho: paginaCarrinho,
  finalizacao: paginaFinalizacao,
  acompanhamento: paginaAcompanhamento,
};

function renderizar(manterRolagem = false) {
  clearTimeout(temporizadorPedido);

  const rota = location.hash.slice(1) || "inicio";
  const conteudo = rota.startsWith("produto-")
    ? paginaProduto(rota.slice("produto-".length))
    : (ROTAS[rota] || paginaInicio)();

  porId("conteudo").innerHTML = conteudo;
  if (!manterRolagem && rota !== ultimaRota) window.scrollTo(0, 0);
  ultimaRota = rota;
}
