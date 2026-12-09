// Seleção da unidade
function selecionarUnidade(chave) {
  estado.unidade = chave;

  // Remove do carrinho o que não existe na unidade escolhida
  Object.keys(estado.carrinho).forEach((chaveItem) => {
    const produto = buscarProduto(chaveItem.split("|")[0]);
    if (!estaDisponivel(produto)) delete estado.carrinho[chaveItem];
  });

  salvarEstado();
  atualizarCabecalho();
  location.hash = destinoAposUnidade || "#cardapio";
  destinoAposUnidade = null;
  renderizar();
}

function paginaUnidade() {
  const cartoes = Object.keys(UNIDADES).map((chave) => {
    const unidade = UNIDADES[chave];
    const selecionada = estado.unidade === chave;

    return `
      <div class="cartao">
        <div class="conteudo">
          <h2>${unidade.nome}</h2>
          <p>Horário: ${unidade.horario}</p>
          <p>Entrega: ${formatarReais(unidade.taxaEntrega)}</p>
          <button class="botao ${selecionada ? "verde" : ""}" onclick="selecionarUnidade('${chave}')">
            ${selecionada ? "Selecionada" : "Selecionar"}
          </button>
        </div>
      </div>`;
  });

  return `
    <h1>Escolha a unidade</h1>
    <p>O cardápio e os preços variam conforme a unidade.</p>
    <div class="grade">${cartoes.join("")}</div>`;
}
