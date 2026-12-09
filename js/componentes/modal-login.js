// Janela de login
function abrirLogin(destino) {
  porId("area-modal").innerHTML = `
    <div class="modal">
      <div class="modal-caixa">
        <h2>Entrar para concluir</h2>
        <p>É necessário entrar para finalizar o pedido. Seus itens continuam salvos.</p>
        <div class="aviso-demo">
          Acesso demonstrativo:<br>${CREDENCIAIS.email} · ${CREDENCIAIS.senha}
        </div>
        <label>E-mail</label>
        <input type="email" id="login-email" value="${CREDENCIAIS.email}">
        <label>Senha</label>
        <input type="password" id="login-senha" value="${CREDENCIAIS.senha}">
        <label class="aviso-lgpd">
          <input type="checkbox" id="login-lgpd" onchange="porId('login-entrar').disabled = !this.checked">
          Li e concordo com o tratamento dos meus dados pessoais para a realização deste pedido,
          conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
        </label>
        <div class="erro" id="login-erro"></div>
        <p>
          <button class="botao verde" id="login-entrar" onclick="confirmarLogin('${destino}')" disabled>Entrar</button>
          <button class="botao contorno" onclick="voltarAoCarrinho()">Voltar ao carrinho</button>
        </p>
      </div>
    </div>`;
}

function fecharModal() {
  porId("area-modal").innerHTML = "";
}

function voltarAoCarrinho() {
  fecharModal();
  location.hash = "#carrinho";
}

function confirmarLogin(destino) {
  const email = porId("login-email").value.trim();
  const senha = porId("login-senha").value;

  if (!porId("login-lgpd").checked) {
    porId("login-erro").textContent = "Aceite o aviso de privacidade para continuar.";
    return;
  }

  if (email !== CREDENCIAIS.email || senha !== CREDENCIAIS.senha) {
    porId("login-erro").textContent = "E-mail ou senha inválidos.";
    return;
  }

  estado.logado = true;
  salvarEstado();
  fecharModal();
  atualizarCabecalho();
  location.hash = destino;
  renderizar();
}
