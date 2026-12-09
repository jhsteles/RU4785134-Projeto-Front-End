// Autenticação e finalização do pedido
const FORMAS_PAGAMENTO = ["Pix", "Cartão de crédito", "Cartão de débito"];

function definirModalidade(modalidade) {
  estado.modalidade = modalidade;
  salvarEstado();
  renderizar(true);
}

function confirmarPedido() {
  const itens = Object.keys(estado.carrinho).map((chave) => {
    const item = detalharItem(chave);
    const nomes = item.complementos.map((c) => c.nome).join(", ");
    return `${item.quantidade}× ${item.produto.nome}${nomes ? ` (${nomes})` : ""}`;
  });

  estado.pedido = {
    id: "RN" + Math.floor(10000 + Math.random() * 89999),
    unidade: estado.unidade,
    itens,
    total: calcularSubtotal() + calcularTaxaEntrega(),
    modalidade: estado.modalidade,
    pagamento: formaPagamento,
    etapa: 1,
  };
  estado.carrinho = {};
  salvarEstado();
  atualizarCabecalho();
  location.hash = "#acompanhamento";
}

function paginaFinalizacao() {
  if (contarItens() === 0) {
    return `<p>Carrinho vazio.</p><a class="botao" href="#cardapio">Ver cardápio</a>`;
  }
  if (!estado.unidade) {
    destinoAposUnidade = "#finalizacao";
    return paginaUnidade();
  }
  if (!estado.logado) {
    abrirLogin("#finalizacao");
    return "";
  }

  const unidade = UNIDADES[estado.unidade];
  const modalidades = [
    { id: "retirada", rotulo: "Retirada na unidade" },
    { id: "entrega", rotulo: `Entrega (${formatarReais(unidade.taxaEntrega)})` },
  ].map((m) => `
    <label class="opcao">
      <input type="radio" name="modalidade" ${estado.modalidade === m.id ? "checked" : ""}
             onchange="definirModalidade('${m.id}')"> ${m.rotulo}
    </label>`).join("");

  const pagamentos = FORMAS_PAGAMENTO.map((forma) => `
    <label class="opcao">
      <input type="radio" name="pagamento" ${formaPagamento === forma ? "checked" : ""}
             onchange="formaPagamento = '${forma}'"> ${forma}
    </label>`).join("");

  const itens = Object.keys(estado.carrinho).map((chave) => {
    const item = detalharItem(chave);
    return `
      <div class="resumo" style="margin: 0 0 6px; padding: 8px 12px">
        <div>
          <span>${item.quantidade}× ${item.produto.nome}</span>
          <span>${formatarReais(item.precoUnitario * item.quantidade)}</span>
        </div>
      </div>`;
  }).join("");

  return `
    <h1>Finalizar pedido</h1>
    <div class="duas-colunas">
      <div>
        <h3>Cliente</h3>
        <p>Cliente Demonstração · ${CREDENCIAIS.email}<br>Unidade ${unidade.nome}</p>
        <h3>Recebimento</h3>${modalidades}
        <h3>Pagamento (demonstrativo)</h3>${pagamentos}
      </div>
      <div>
        <h3>Resumo</h3>${itens}${montarResumoFinanceiro()}
        <p>
          <button class="botao verde" onclick="confirmarPedido()">Confirmar pedido</button>
          <a class="botao contorno" href="#carrinho">Voltar</a>
        </p>
      </div>
    </div>`;
}
