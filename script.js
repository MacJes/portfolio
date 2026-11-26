// Seleciona o botão que muda o tema do site.
var botao = document.getElementById('tema');

botao.addEventListener('click', function() {
    document.body.classList.toggle('escuro');

    // Altera o texto do botão de acordo com o tema atual.
    if (document.body.classList.contains('escuro')) {
        botao.textContent = 'Tema claro';
    } else {
        botao.textContent = 'Tema escuro';
    }
});
