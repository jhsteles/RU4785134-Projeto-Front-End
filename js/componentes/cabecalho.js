// Cabeçalho 
const INTERFACES = [
  { id: "web", rotulo: "Web" },
  { id: "mobile", rotulo: "Mobile" },
  { id: "totem", rotulo: "Totem" },
];

function atualizarCabecalho() {
  const nomeUnidade = estado.unidade ? UNIDADES[estado.unidade].nome : "Unidade";

  porId("link-carrinho").textContent = `Carrinho (${contarItens()})`;
  porId("link-unidade").textContent = nomeUnidade;
  porId("botao-login").textContent = estado.logado ? "Sair" : "Entrar";
}

function aoClicarEmLogin() {
  if (!estado.logado) {
    abrirLogin("#inicio");
    return;
  }
  estado.logado = false;
  salvarEstado();
  atualizarCabecalho();
  renderizar();
}

// Troca o layout do site
function definirInterface(idInterface) {
  estado.interface = idInterface;
  salvarEstado();
  document.documentElement.setAttribute("data-interface", idInterface);

  porId("seletor-interface").innerHTML = INTERFACES.map((opcao) => {
    const ativo = opcao.id === idInterface ? "ativo" : "";
    return `<button class="botao-interface ${ativo}" onclick="definirInterface('${opcao.id}')">${opcao.rotulo}</button>`;
  }).join("");

  window.scrollTo(0, 0);
}
