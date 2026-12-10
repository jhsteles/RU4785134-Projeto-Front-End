# Raízes do Nordeste

Aplicação web desenvolvida com HTML, CSS e JavaScript puro, simulando o sistema de pedidos online de uma rede de restaurantes de culinária nordestina brasileira.

> Projeto Multidisciplinar desenvolvido como parte do curso de **Análise e Desenvolvimento em Sistemas** na **UNINTER**.

---

## 📸 Visão Geral

O sistema simula uma aplicação de pedidos para restaurante, com navegação entre filiais, carrinho de compras funcional, e consentimento de dados (LGPD).

---

## ✨ Funcionalidades

- **Cardápio** — Listagem de produtos
- **Carrinho** — Adição, remoção de itens e cálculo automático do total
- **Pedido** — Fluxo de pagamento (PIX ou Cartão) com linha do tempo de status em tempo real
- **Banner LGPD** — Consentimento de uso de dados com opção de aceitar ou recusar
- **Seletor de Unidade** — Escolha entre diferentes unidades do restaurante

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia 
| HTML5 
| CSS3 
| JavaScript

---

## 📁 Estrutura do Projeto

```
raizes-do-nordeste/
├── css/
│   ├── base.css               # Estilos globais, variáveis e reset
│   ├── componentes.css        # Estilos de elementos reutilizáveis (botões, cards, modais)
│   └── interfaces.css         # Layouts e estilos específicos das páginas
├── js/
│   ├── componentes/
│   │   ├── aviso.js           # aviso na interface
│   │   ├── cabecalho.js       # Barra de navegação e cabeçalho
│   │   ├── cartao-produto.js  # Cards dos produtos do cardápio
│   │   └── modal-login.js     # Janela de autenticação
│   ├── dados/
│   │   ├── credenciais.js     # Dados de acesso/autenticação
│   │   ├── produtos.js        # Catálogo dos produtos
│   │   └── unidades.js        # Informações das lojas/unidades
│   ├── paginas/
│   │   ├── acompanhamento.js  # Página de rastreamento/status do pedido
│   │   ├── cardapio.js        # Página de listagem e filtro do cardápio
│   │   ├── carrinho.js        # Página do carrinho de compras
│   │   ├── finalizacao.js     # Página de checkout e pagamento
│   │   ├── inicio.js          # Página inicial
│   │   ├── produto.js         # Página de detalhes de um produto
│   │   └── unidade.js         # Página de detalhes da unidade
│   ├── app.js                 # Inicialização da aplicação
│   ├── estado.js              # Gerenciamento de estado global
│   ├── regras-carrinho.js     # Cálculo, itens e regras do carrinho
│   ├── roteador.js            # Controlador de navegação e rotas
│   └── utilitarios.js         # Funções auxiliares
└── recursos/
    └── imagens/               # Imagens do cardápio

```

---

## 🚀 Como acessar

- Site publicado em: https://jhsteles.github.io/RU4785134-Projeto-Front-End

---


## 📱 Design

A interface adota o padrão **Mobile First**, garantindo boa usabilidade em dispositivos de diferentes tamanhos.

---

## 🎯 Aprendizados e Conceitos Aplicados

- Arquitetura com JavaScript puro (sem frameworks)
- Manipulação do DOM para navegação entre "telas" sem recarregamento
- Gerenciamento de estado local com variáveis JS
- Layout responsivo com CSS Flexbox e Grid
- Componentização de elementos via JavaScript
- Simulação de fluxo de pagamento e status de pedido
- Boas práticas de acessibilidade (`aria-*`, `role`, `hidden`)
- Aplicação de conceitos de LGPD na interface

---

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos.
