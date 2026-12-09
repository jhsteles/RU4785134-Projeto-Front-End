// Carrinho
function montarResumoFinanceiro() {
  const subtotal = calcularSubtotal();
  const taxa = calcularTaxaEntrega();
  const textoTaxa = estado.modalidade === "entrega" ? formatarReais(taxa) : "—";

  return `
    <div class="resumo">
      <div><span>Subtotal</span><span>${formatarReais(subtotal)}</span></div>
      <div><span>Taxa de entrega</span><span>${textoTaxa}</span></div>
      <div class="total"><span>Total</span><span>${formatarReais(subtotal + taxa)}</span></div>
    </div>`;
}

// Login só é exigido neste ponto. O carrinho é preservado durante o login.
function finalizarPedido() {
  if (contarItens() === 0) return;

  if (!estado.unidade) {
    destinoAposUnidade = "#carrinho";
    location.hash = "#unidade";
    return;
  }

  if (estado.logado) location.hash = "#finalizacao";
  else abrirLogin("#finalizacao");
}

function paginaCarrinho() {
  const chaves = Object.keys(estado.carrinho);

  if (chaves.length === 0) {
    return `
      <h1>Carrinho</h1>
      <p>Seu carrinho está vazio.</p>
      <a class="botao" href="#cardapio">Ver cardápio</a>`;
  }

  const itens = chaves.map((chave) => {
    const item = detalharItem(chave);
    const complementos = item.complementos.map((c) => c.nome).join(", ");

    return `
      <div class="item-carrinho">
        ${montarImagemPrato(item.produto)}
        <div class="item-info">
          <b>${item.produto.nome}</b><br><small>${complementos}</small>
          <div class="preco">${formatarReais(item.precoUnitario * item.quantidade)}</div>
        </div>
        <div class="seletor-quantidade">
          <button onclick="alterarQuantidade('${chave}', -1)">−</button>
          <b>${item.quantidade}</b>
          <button onclick="alterarQuantidade('${chave}', 1)">+</button>
        </div>
        <button class="botao contorno pequeno" onclick="removerItem('${chave}')" >Remover</button>
      </div>`;
  });

  return `
    <h1>Carrinho</h1>
    ${estado.unidade ? `<p>Unidade ${UNIDADES[estado.unidade].nome}</p>` : ""}
    ${itens.join("")}
    ${montarResumoFinanceiro()}
    <p>
      <a class="botao contorno" href="#cardapio">Continuar comprando</a>
      <button class="botao verde" onclick="finalizarPedido()">Finalizar pedido</button>
    </p>`;
}
