let quantidade = 0;

const botoes = document.querySelectorAll(".adicionar");
const contador = document.getElementById("quantidade");
const aviso = document.getElementById("aviso");

botoes.forEach(function(botao) {
  botao.addEventListener("click", function() {
    quantidade++;
    contador.textContent = quantidade;

    const produto = botao.dataset.nome;
    aviso.textContent = produto + " foi adicionado!";
  });
});
