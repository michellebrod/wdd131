"use strict";
const campoBusca = document.querySelector("#buscar-atracao");
const campoCategoria = document.querySelector("#filtrar-categoria");
const galeria = document.querySelector("#galeria-atracoes");
const contador = document.querySelector("#contador-atracoes");
const aviso = document.querySelector("#nenhum-resultado");
function criarCartao(atracao) {
  const salvo = obterFavoritos().includes(atracao.id);
  const card = document.createElement("article");
  card.className = "cartao-atracao";
  card.id = atracao.id;
  card.innerHTML = `<img src="${atracao.imagem}" width="720" height="475" alt="${atracao.alt}" loading="lazy"><div class="cartao-atracao-texto"><span class="categoria">${atracao.categoria}</span><h3>${atracao.nome}</h3><p>${atracao.descricao}</p><p class="dica"><strong>Uma dica:</strong> ${atracao.dica}</p><button type="button" class="favorito-botao" data-id="${atracao.id}" aria-pressed="${salvo}" aria-label="${salvo ? "Remover" : "Salvar"} ${atracao.nome} ${salvo ? "dos favoritos" : "nos favoritos"}"><span aria-hidden="true">${salvo ? "♥" : "♡"}</span> ${salvo ? "Salvo nos favoritos" : "Salvar nos favoritos"}</button></div>`;
  return card;
}
function exibirAtracoes() {
  const busca = campoBusca.value.trim().toLocaleLowerCase("pt-BR");
  const categoria = campoCategoria.value;
  const lista = atracoesParis.filter(item => (categoria === "todas" || item.categoria === categoria) && (item.nome.toLocaleLowerCase("pt-BR").includes(busca) || item.descricao.toLocaleLowerCase("pt-BR").includes(busca)));
  galeria.replaceChildren(...lista.map(criarCartao));
  contador.textContent = `${lista.length} ${lista.length === 1 ? "atração encontrada" : "atrações encontradas"}`;
  aviso.hidden = lista.length > 0;
}
campoBusca.addEventListener("input", exibirAtracoes);
campoCategoria.addEventListener("change", exibirAtracoes);
galeria.addEventListener("click", evento => {
  const botao = evento.target.closest("button[data-id]");
  if (!botao) return;

  const id = botao.dataset.id;
  const salvoComSucesso = alternarFavorito(id);
  if (!salvoComSucesso) {
    aviso.textContent = "Não foi possível salvar seus favoritos neste navegador. Verifique se o armazenamento está habilitado.";
    aviso.hidden = false;
    return;
  }

  const salvo = obterFavoritos().includes(id);
  const atracao = atracoesParis.find(item => item.id === id);
  botao.setAttribute("aria-pressed", `${salvo}`);
  botao.setAttribute("aria-label", `${salvo ? "Remover" : "Salvar"} ${atracao.nome} ${salvo ? "dos favoritos" : "nos favoritos"}`);
  botao.innerHTML = `<span aria-hidden="true">${salvo ? "♥" : "♡"}</span> ${salvo ? "Salvo nos favoritos" : "Salvar nos favoritos"}`;
});
exibirAtracoes();
if (location.hash) {
  const destino = document.getElementById(location.hash.slice(1));
  if (destino) destino.scrollIntoView({block:"center"});
}
