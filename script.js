document.addEventListener("DOMContentLoaded", () => {
  const conteudo = document.querySelector(".carrosel-conteudo");
  const btnEsquerda = document.getElementById("btn-esquerda");
  const btnDireita = document.getElementById("btn-direita");

  // O índice da primeira imagem visível
  let indiceAtual = 0;

  // O número total de imagens
  const totalImagens = conteudo.children.length;

  // Quantas imagens aparecem por vez (o que definimos no CSS)
  const visivelPorVez = 3;

  function atualizarCarrossel() {
    // Calcula o deslocamento. Cada imagem é 33.333%
    const deslocamento = indiceAtual * (100 / visivelPorVez);

    // Aplica o movimento horizontal
    conteudo.style.transform = `translateX(-${deslocamento}%)`;
  }

  btnDireita.addEventListener("click", () => {
    // Se ainda não chegamos no final (total de imagens - 3 visíveis)
    if (indiceAtual < totalImagens - visivelPorVez) {
      indiceAtual++;
      atualizarCarrossel();
    }
  });

  btnEsquerda.addEventListener("click", () => {
    // Se ainda não estamos na primeira imagem
    if (indiceAtual > 0) {
      indiceAtual--;
      atualizarCarrossel();
    }
  });

  // Inicializa o carrossel na posição 0
  atualizarCarrossel();
});
