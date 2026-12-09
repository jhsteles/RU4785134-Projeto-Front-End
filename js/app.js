carregarEstado();

porId("botao-login").onclick = aoClicarEmLogin;
porId("ano-rodape").textContent = new Date().getFullYear();
window.addEventListener("hashchange", () => renderizar());

definirInterface(estado.interface || "web");
atualizarCabecalho();
renderizar();
