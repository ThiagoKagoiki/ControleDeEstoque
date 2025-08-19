// Funções localStorage
function salvarDados(chave, dados) {
  localStorage.setItem(chave, JSON.stringify(dados));
}
function carregarDados(chave, padrao = []) {
  return JSON.parse(localStorage.getItem(chave)) || padrao;
}

// Carregar dados ou iniciar
let produtos = carregarDados("produtos", []);
let lancamentos = carregarDados("lancamentos", []);

// Recalcula estoque somando entradas e saídas dos lançamentos
function recalcularEstoque() {
  produtos = [];
  lancamentos.forEach(l => {
    let item = produtos.find(p => p.nome.toLowerCase() === l.produto.toLowerCase());
    if (!item) {
      item = { nome: l.produto, entrada: 0, saida: 0 };
      produtos.push(item);
    }
    if (l.tipo === "ENTRADA") item.entrada += Number(l.qtd);
    else if (l.tipo === "SAÍDA") item.saida += Number(l.qtd);
  });
  salvarDados("produtos", produtos);
}

// Render tabela estoque
function renderEstoque() {
  const tbody = document.querySelector("#estoqueTable tbody");
  tbody.innerHTML = "";
  produtos.forEach(p => {
    const saldo = p.entrada - p.saida;
    const situacao = saldo <= 5 ? "COMPRAR" : "OK";
    const alarme = saldo <= 5 ? "🔴" : "🟢";
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${p.nome}</td><td>${p.entrada}</td><td>${p.saida}</td><td>${saldo}</td><td>${situacao}</td><td>${alarme}</td>`;
    tbody.appendChild(tr);
  });
}

// Render tabela lançamentos com botão remover
function renderLancamentos() {
  const tbody = document.querySelector("#lancamentosTable tbody");
  tbody.innerHTML = "";
  lancamentos.forEach((l, idx) => {
    const data = new Date()
    const dataFormatada = data.toLocaleDateString("pt-BR");
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${dataFormatada}</td><td>${l.tipo}</td><td>${l.desc}</td><td>${l.produto}</td><td>${l.qtd}</td>
        <td><button onclick="removerLancamento(${idx})">Remover</button></td>`;
    tbody.appendChild(tr);
  });
}

// Adicionar lançamento e atualizar dados
function adicionarLancamento( tipo, desc, produto, qtd) {
  lancamentos.push({ tipo, desc, produto, qtd: Number(qtd) });
  salvarDados("lancamentos", lancamentos);
  recalcularEstoque();
  salvarDados("produtos", produtos);
  renderLancamentos();
  renderEstoque();
}

// Remover lançamento e atualizar dados
function removerLancamento(index) {
  lancamentos.splice(index, 1);
  salvarDados("lancamentos", lancamentos);
  recalcularEstoque();
  salvarDados("produtos", produtos);
  renderLancamentos();
  renderEstoque();
}

// Alterna entre as seções
document.getElementById("btnLancamentos").addEventListener("click", () => {
  document.getElementById("lancamentosSection").style.display = "block";
  document.getElementById("estoqueSection").style.display = "none";
  setActiveBtn("btnLancamentos");
});
document.getElementById("btnEstoque").addEventListener("click", () => {
  document.getElementById("lancamentosSection").style.display = "none";
  document.getElementById("estoqueSection").style.display = "block";
  setActiveBtn("btnEstoque");
});

function setActiveBtn(id) {
  document.querySelectorAll(".menu button").forEach(btn => {
    btn.id === id ? btn.classList.add("active") : btn.classList.remove("active");
  });
}

// Evento submit do formulário
document.getElementById("formLancamento").addEventListener("submit", e => {
  e.preventDefault();
  const tipo = document.getElementById("tipo").value;
  const desc = document.getElementById("desc").value.trim();
  const produto = document.getElementById("produto").value.trim();
  const qtd = document.getElementById("qtd").value;



  adicionarLancamento( tipo, desc, produto, qtd);

  e.target.reset();
});

// Inicializa com data atual e renderiza tabelas
window.onload = () => {
  recalcularEstoque();
  renderLancamentos();
  renderEstoque();
};
