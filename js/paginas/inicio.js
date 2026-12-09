// Página inicial
function paginaInicio() {
  const populares = ["c1", "m4", "t1", "b1"].map(buscarProduto);

  return `
    <section class="destaque">
      <h1>O sabor do Nordeste.</h1>
      <p>Cuscuz, macaxeira, tapiocas e sucos naturais. Tradição nordestina com a praticidade de pedir online.</p>
      <a class="botao" href="#cardapio">Ver cardápio</a>
    </section>

    <h2 class="secao">Destaques e populares</h2>
    <div class="grade">${populares.map(montarCartaoProduto).join("")}</div>`;
}
