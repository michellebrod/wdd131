"use strict";
const CHAVE_PLANO = "bonjourParisPlanejamento";
const form = document.querySelector("#form-viagem");
const listaFavoritos = document.querySelector("#lista-favoritos");
function renderizarFavoritos() {
  const favoritos = obterFavoritos();
  const selecionadas = atracoesParis.filter(item => favoritos.includes(item.id));
  listaFavoritos.replaceChildren(...selecionadas.map(item => {
    const li = document.createElement("li");
    li.innerHTML = `<img src="${item.imagem}" alt="" width="88" height="60" loading="lazy"><div><strong>${item.nome}</strong><small>${item.categoria}</small></div><button type="button" data-remover="${item.id}" aria-label="Remover ${item.nome} dos favoritos">Remover</button>`;
    return li;
  }));
  document.querySelector("#total-favoritos").textContent = `${selecionadas.length}`;
  document.querySelector("#favoritos-vazios").hidden = selecionadas.length > 0;
  document.querySelector("#limpar-favoritos").hidden = selecionadas.length === 0;
}
function mostrarResumo(plano) {
  const painel = document.querySelector("#resumo-plano");
  const detalhes = document.querySelector("#detalhes-plano");
  const p = document.createElement("p");
  const nome = plano.nome ? `${plano.nome}, ` : "";
  p.textContent = `${nome}você escolheu ${plano.mes.toLowerCase()} para sua visita de ${plano.dias} ${Number(plano.dias) === 1 ? "dia" : "dias"}.`;
  const interesses = document.createElement("p");
  interesses.textContent = plano.interesses.length ? `Interesses: ${plano.interesses.join(", ")}.` : "Você ainda não selecionou interesses.";
  const sonho = document.createElement("p");
  sonho.textContent = plano.observacoes ? `Seu sonho especial: ${plano.observacoes}` : "Você pode atualizar seu planejamento quando quiser.";
  detalhes.replaceChildren(p, interesses, sonho);
  painel.hidden = false;
}
function carregarPlano() {
  try {
    const plano = JSON.parse(localStorage.getItem(CHAVE_PLANO));
    if (!plano || !plano.mes || !plano.dias || !Array.isArray(plano.interesses)) return;
    form.elements.nome.value = plano.nome || "";
    form.elements.mes.value = plano.mes;
    form.elements.dias.value = plano.dias;
    form.elements.observacoes.value = plano.observacoes || "";
    form.querySelectorAll('input[name="interesses"]').forEach(input => input.checked = plano.interesses.includes(input.value));
    mostrarResumo(plano);
  } catch (erro) {
    localStorage.removeItem(CHAVE_PLANO);
  }
}
form.addEventListener("submit", evento => {
  evento.preventDefault();
  const dados = new FormData(form);
  const plano = {
    nome: `${dados.get("nome") || ""}`.trim(),
    mes: `${dados.get("mes") || ""}`,
    dias: `${dados.get("dias") || ""}`,
    interesses: dados.getAll("interesses"),
    observacoes: `${dados.get("observacoes") || ""}`.trim()
  };
  localStorage.setItem(CHAVE_PLANO, JSON.stringify(plano));
  document.querySelector("#mensagem-plano").textContent = "Seu planejamento foi salvo neste navegador!";
  mostrarResumo(plano);
});
listaFavoritos.addEventListener("click", evento => {
  const botao = evento.target.closest("button[data-remover]");
  if (!botao) return;
  salvarFavoritos(obterFavoritos().filter(id => id !== botao.dataset.remover));
  renderizarFavoritos();
});
document.querySelector("#limpar-favoritos").addEventListener("click", () => {
  salvarFavoritos([]);
  renderizarFavoritos();
});
renderizarFavoritos();
carregarPlano();
window.addEventListener("pageshow", renderizarFavoritos);
window.addEventListener("storage", evento => {
  if (evento.key === CHAVE_FAVORITOS || evento.key === null) renderizarFavoritos();
});
