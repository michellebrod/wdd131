"use strict";
const CHAVE_FAVORITOS = "bonjourParisFavoritos";
function obterFavoritos() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE_FAVORITOS) || "[]");
    return Array.isArray(dados) ? dados.filter(id => typeof id === "string") : [];
  } catch (erro) {
    return [];
  }
}
function salvarFavoritos(lista) {
  try {
    localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(lista));
    atualizarIndicador();
    return true;
  } catch (erro) {
    console.error("Não foi possível salvar favoritos:", erro);
    return false;
  }
}
function alternarFavorito(id) {
  const lista = obterFavoritos();
  const novaLista = lista.includes(id)
    ? lista.filter(item => item !== id)
    : [...lista, id];
  return salvarFavoritos(novaLista);
}
function atualizarIndicador() {
  document.querySelectorAll(".indicador-favoritos").forEach(indicador => {
    indicador.textContent = `${obterFavoritos().length}`;
  });
}
function configurarMenu() {
  const botao = document.querySelector(".botao-menu");
  const menu = document.querySelector("#menu-principal");
  if (!botao || !menu) return;
  botao.addEventListener("click", () => {
    const aberto = botao.getAttribute("aria-expanded") === "true";
    botao.setAttribute("aria-expanded", `${!aberto}`);
    botao.setAttribute("aria-label", aberto ? "Abrir menu de navegação" : "Fechar menu de navegação");
    botao.querySelector("span").textContent = aberto ? "☰" : "✕";
    menu.classList.toggle("aberto", !aberto);
  });
  menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menu.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-label", "Abrir menu de navegação");
    botao.querySelector("span").textContent = "☰";
  }));
}
function preencherRodape() {
  const data = new Date();
  document.querySelectorAll(".ano-atual").forEach(item => item.textContent = `${data.getFullYear()}`);
  document.querySelectorAll(".ultima-modificacao").forEach(item => item.textContent = `Última modificação: ${document.lastModified}`);
}
configurarMenu();
atualizarIndicador();
preencherRodape();
