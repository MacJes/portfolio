var start = document.getElementById('start');
start.addEventListener('click', function() {
    document.getElementById('jornada').scrollIntoView();
});

var botao = document.getElementById('botao');
var servicos = document.getElementById('servicos');
botao.addEventListener('click', function() {
    if (servicos.hidden) {
        servicos.hidden = false;
        botao.textContent = 'Ocultar serviços -';
    } else {
        servicos.hidden = true;
        botao.textContent = 'Conhecer serviços +';
    }
});
