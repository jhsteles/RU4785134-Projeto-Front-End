// Acompanhamento do pedido
const INTERVALO_ETAPA_MS = 5000;

function paginaAcompanhamento() {
  const pedido = estado.pedido;
  if (!pedido) {
    return `<p>Nenhum pedido em andamento.</p><a class="botao" href="#cardapio">Ver cardápio</a>`;
  }

  const etapas = [
    "Pedido recebido",
    `Pagamento confirmado (${pedido.pagamento} · Aprovado)`,
    "Em preparação",
    pedido.modalidade === "entrega" ? "Saiu para entrega" : "Pronto para retirada",
    "Pedido concluído",
  ];

  if (pedido.etapa < etapas.length) {
    temporizadorPedido = setTimeout(() => {
      pedido.etapa++;
      salvarEstado();
      if (location.hash === "#acompanhamento") renderizar(true);
    }, INTERVALO_ETAPA_MS);
  }

  const linhaDoTempo = etapas.map((texto, indice) => {
    const numero = indice + 1;
    const classe = numero < pedido.etapa ? "feito" : numero === pedido.etapa ? "atual feito" : "";
    return `<li class="${classe}">${texto}</li>`;
  }).join("");

  return `
    <h1>Pedido #${pedido.id}</h1>
    <div class="resumo">
      <div><span>Unidade</span><span>${UNIDADES[pedido.unidade].nome}</span></div>
      <div><span>Recebimento</span><span>${pedido.modalidade === "entrega" ? "Entrega" : "Retirada na unidade"}</span></div>
      <div><span>Total</span><b>${formatarReais(pedido.total)}</b></div>
    </div>
    <p>${pedido.itens.join("<br>")}</p>
    <h3>Status: ${etapas[pedido.etapa - 1]}</h3>
    <ol class="linha-tempo">${linhaDoTempo}</ol>
    <a class="botao verde" href="#cardapio">Voltar ao cardápio e nova compra</a>`;
}
