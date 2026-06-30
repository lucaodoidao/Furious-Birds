// =============================================================
// Furious Birds — main.js
// Por enquanto: encontrar a tela de desenho e pintar o chão.
// =============================================================

// 1) Encontramos o <canvas> pelo "id" que demos a ele no HTML ("jogo").
//    A constante "canvas" agora guarda uma referência a esse elemento.
const canvas = document.getElementById("jogo");

// 2) Pedimos ao canvas o "pincel" 2D. Quase tudo que desenhamos
//    (retângulos, círculos, imagens) é feito através deste objeto "ctx".
//    "ctx" é abreviação de "context" (contexto de desenho).
const ctx = canvas.getContext("2d");

// -------------------------------------------------------------
// IMPORTANTE — o sistema de coordenadas do canvas:
//
//   (0,0) fica no CANTO SUPERIOR ESQUERDO.
//   x cresce para a DIREITA  -->
//   y cresce para BAIXO       (sim, ao contrário da matemática da escola!)
//
//   Nosso canvas tem 800 de largura e 600 de altura (definido no HTML).
//   Então o canto inferior direito é o ponto (800, 600).
// -------------------------------------------------------------

// 3) Vamos desenhar o chão: um retângulo verde na faixa de baixo da tela.

// Primeiro escolhemos a cor de preenchimento.
ctx.fillStyle = "#558b2f"; // verde grama

// Depois pintamos o retângulo. fillRect(x, y, largura, altura):
//   x = 0          -> começa na borda esquerda
//   y = 500        -> começa 500px abaixo do topo
//   largura = 800  -> ocupa toda a largura
//   altura = 100   -> vai de y=500 até y=600 (o fundo da tela)
ctx.fillRect(0, 500, 800, 100);
