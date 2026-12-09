// Cardápio
function montarListaProdutos() {
  const busca = filtros.busca.toLowerCase();
  const encontrados = PRODUTOS.filter((produto) => produto.nome.toLowerCase().includes(busca));

  return encontrados.length
    ? encontrados.map(montarCartaoProduto).join("")
    : "<p>Nenhum produto encontrado.</p>";
}

// Atualiza só a lista, para o campo de busca não perder o foco
function atualizarBusca(texto) {
  filtros.busca = texto;
  porId("lista-produtos").innerHTML = montarListaProdutos();
}

function paginaCardapio() {
  if (!estado.unidade) {
    destinoAposUnidade = "#cardapio";
    return paginaUnidade();
  }

  const busca = filtros.busca.replace(/"/g, "&quot;");

  return `
    <h1>Cardápio · ${UNIDADES[estado.unidade].nome}</h1>
    <input type="search" placeholder="Buscar produto..." value="${busca}"
           oninput="atualizarBusca(this.value)">
    <div class="grade" id="lista-produtos">${montarListaProdutos()}</div>`;
}
