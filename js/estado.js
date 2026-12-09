const CHAVE_ARMAZENAMENTO = "raizes-do-nordeste";

const estado = {
  unidade: null,          // chave de UNIDADES (ex.: "recife")
  carrinho: {},           // { "idProduto|indicesComplementos": quantidade }
  logado: false,
  pedido: null,           // último pedido confirmado
  modalidade: "retirada", // "retirada" ou "entrega"
  interface: "web",       // "web", "mobile" ou "totem"
};

const filtros = { busca: "" };
let selecaoProduto = { id: null, quantidade: 1, complementos: [] };
let destinoAposUnidade = null;
let formaPagamento = "Pix";
let ultimaRota = null;
let temporizadorPedido = null;

function carregarEstado() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_ARMAZENAMENTO));
    if (salvo) Object.assign(estado, salvo);
  } catch (erro) {
  }
}

function salvarEstado() {
  try {
    localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(estado));
  } catch (erro) {
  }
}
