"use strict";

const campoBusca = document.querySelector("#buscar-atracao");
const campoCategoria = document.querySelector("#filtrar-categoria");
const galeria = document.querySelector("#galeria-atracoes");
const contador = document.querySelector("#contador-atracoes");
const aviso = document.querySelector("#nenhum-resultado");
const mensagemFavoritos = document.querySelector("#mensagem-favoritos");

function criarCartao(atracao) {
  const salvo = obterFavoritos().includes(atracao.id);
  const cartao = document.createElement("article");
  cartao.className = "cartao-atracao";
  cartao.id = atracao.id;
  cartao.innerHTML = `
    <div class="cartao-atracao-midia">
      <img src="${atracao.imagem}" alt="${atracao.alt}" width="720" height="475" loading="lazy">
      <button type="button" class="favorito-botao" data-id="${atracao.id}"
        aria-pressed="${salvo}"
        aria-label="${salvo ? "Remover" : "Salvar"} ${atracao.nome} ${salvo ? "dos favoritos" : "nos favoritos"}">
        <span aria-hidden="true">${salvo ? "♥" : "♡"}</span>
        ${salvo ? "Salvo nos favoritos" : "Salvar nos favoritos"}
      </button>
    </div>
    <div class="cartao-atracao-texto">
      <span class="categoria">${atracao.categoria}</span>
      <h3>${atracao.nome}</h3>
      <p>${atracao.descricao}</p>
      <p class="dica"><strong>Uma dica:</strong> ${atracao.dica}</p>
    </div>`;
  return cartao;
}

function exibirAtracoes() {
  const busca = campoBusca.value.trim().toLocaleLowerCase("pt-BR");
  const categoria = campoCategoria.value;
  const filtradas = atracoesParis.filter(item =>
    (categoria === "todas" || item.categoria === categoria) &&
    (item.nome.toLocaleLowerCase("pt-BR").includes(busca) ||
      item.descricao.toLocaleLowerCase("pt-BR").includes(busca))
  );
  galeria.replaceChildren(...filtradas.map(criarCartao));
  contador.textContent = `${filtradas.length} ${filtradas.length === 1 ? "atração encontrada" : "atrações encontradas"}`;
  aviso.hidden = filtradas.length > 0;
  if (!aviso.hidden) {
    aviso.textContent = "Nenhuma atração corresponde à sua busca. Experimente outra palavra ou categoria.";
  }
}

function atualizarBotao(botao, atracao, salvo) {
  botao.setAttribute("aria-pressed", `${salvo}`);
  botao.setAttribute("aria-label", `${salvo ? "Remover" : "Salvar"} ${atracao.nome} ${salvo ? "dos favoritos" : "nos favoritos"}`);
  botao.innerHTML = `<span aria-hidden="true">${salvo ? "♥" : "♡"}</span> ${salvo ? "Salvo nos favoritos" : "Salvar nos favoritos"}`;
}

campoBusca.addEventListener("input", exibirAtracoes);
campoCategoria.addEventListener("change", exibirAtracoes);

galeria.addEventListener("click", evento => {
  const alvo = evento.target;
  if (!(alvo instanceof Element)) return;
  const botao = alvo.closest("button.favorito-botao[data-id]");
  if (!botao) return;

  const atracao = atracoesParis.find(item => item.id === botao.dataset.id);
  if (!atracao) {
    console.error("Atração não encontrada:", botao.dataset.id);
    return;
  }

  if (!alternarFavorito(atracao.id)) {
    mensagemFavoritos.textContent = "Não foi possível salvar os favoritos. Verifique se o armazenamento do navegador está permitido.";
    return;
  }

  const salvo = obterFavoritos().includes(atracao.id);
  atualizarBotao(botao, atracao, salvo);
  mensagemFavoritos.textContent = salvo
    ? `Você adicionou ${atracao.nome} aos favoritos. Veja sua seleção em Minha Viagem.`
    : `Você removeu ${atracao.nome} dos favoritos.`;
});

exibirAtracoes();
window.addEventListener("pageshow", exibirAtracoes);
window.addEventListener("storage", evento => {
  if (evento.key === CHAVE_FAVORITOS || evento.key === null) exibirAtracoes();
});

if (location.hash) {
  const destino = document.getElementById(location.hash.slice(1));
  if (destino) destino.scrollIntoView({ block: "center" });
}
