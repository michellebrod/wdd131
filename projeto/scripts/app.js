"use strict";

const CHAVE_FAVORITOS = "bonjourParisFavoritos";

function obterFavoritos() {
  try {
    const valor = localStorage.getItem(CHAVE_FAVORITOS);
    if (!valor) return [];
    const favoritos = JSON.parse(valor);
    return Array.isArray(favoritos)
      ? favoritos.filter(id => typeof id === "string")
      : [];
  } catch (erro) {
    console.error("Erro ao ler os favoritos:", erro);
    return [];
  }
}

function atualizarIndicador() {
  const quantidade = obterFavoritos().length;
  document.querySelectorAll(".indicador-favoritos").forEach(indicador => {
    indicador.textContent = `${quantidade}`;
  });
}

function salvarFavoritos(favoritos) {
  try {
    localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(favoritos));
    atualizarIndicador();
    return true;
  } catch (erro) {
    console.error("Erro ao gravar favoritos no localStorage:", erro);
    return false;
  }
}

function alternarFavorito(id) {
  const favoritos = obterFavoritos();
  const atualizados = favoritos.includes(id)
    ? favoritos.filter(item => item !== id)
    : [...favoritos, id];
  return salvarFavoritos(atualizados);
}

function configurarMenu() {
  const botao = document.querySelector(".botao-menu");
  const menu = document.querySelector("#menu-principal");
  if (!botao || !menu) return;

  botao.addEventListener("click", () => {
    const abrir = botao.getAttribute("aria-expanded") !== "true";
    botao.setAttribute("aria-expanded", `${abrir}`);
    botao.setAttribute("aria-label", abrir ? "Fechar menu de navegação" : "Abrir menu de navegação");
    const icone = botao.querySelector("span");
    if (icone) icone.textContent = abrir ? "✕" : "☰";
    menu.classList.toggle("aberto", abrir);
  });

  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("aberto");
      botao.setAttribute("aria-expanded", "false");
      botao.setAttribute("aria-label", "Abrir menu de navegação");
      const icone = botao.querySelector("span");
      if (icone) icone.textContent = "☰";
    });
  });
}

function preencherRodape() {
  const d = new Date();
  document.querySelectorAll(".ano-atual").forEach(elemento => {
    elemento.textContent = `${d.getFullYear()}`;
  });
  document.querySelectorAll(".ultima-modificacao").forEach(elemento => {
    elemento.textContent = `Última modificação: ${document.lastModified}`;
  });
}

configurarMenu();
atualizarIndicador();
preencherRodape();

window.addEventListener("pageshow", atualizarIndicador);
window.addEventListener("storage", evento => {
  if (evento.key === CHAVE_FAVORITOS || evento.key === null) atualizarIndicador();
});
