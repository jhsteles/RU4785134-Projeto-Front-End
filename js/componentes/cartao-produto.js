function montarImagemPrato(produto, classeExtra = "") {
  const foto = produto.imagem
    ? `<img src="${produto.imagem}" alt="${produto.nome}" loading="lazy" onerror="this.remove()">`
    : "";

  return `<div class="imagem-prato ${classeExtra}" role="img" aria-label="${produto.nome}">${foto}</div>`;
}

function montarCartaoProduto(produto) {
  const acao = estaDisponivel(produto)
    ? `<button class="botao pequeno" onclick="adicionarAoCarrinho('${produto.id}')">Adicionar</button>`
    : `<span class="erro">Indisponível nesta unidade</span>`;

  return `
    <div class="cartao">
      <a href="#produto-${produto.id}">${montarImagemPrato(produto)}</a>
      <div class="conteudo">
        <b>${produto.nome}</b>
        <p>${produto.descricao}</p>
        <div class="preco">${formatarReais(precoNaUnidade(produto))}</div>
        ${acao}
      </div>
    </div>`;
}
