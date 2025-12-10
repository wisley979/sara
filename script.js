// Debug: Verificar se o script está carregando
console.log('Script carregado!');

// Selecionar elementos
const entrada = document.getElementById('entrada');
const conteudo = document.getElementById('conteudo');
const simBtn = document.getElementById('sim');
const naoBtn = document.getElementById('nao');
const coracoesContainer = document.getElementById('coracoes-container');

// Função para gerar corações flutuantes
function gerarCoracoes() {
    for (let i = 0; i < 20; i++) {  // Gera 20 corações
        const coracao = document.createElement('div');
        coracao.className = 'coracao';
        coracao.textContent = ['❤️', '💖', '💕', '💗'][Math.floor(Math.random() * 4)];  // Corações variados
        coracao.style.left = Math.random() * 100 + '%';
        coracao.style.animationDelay = Math.random() * 5 + 's';
        coracao.style.fontSize = (Math.random() * 2 + 1) + 'rem';  // Tamanhos variados
        coracoesContainer.appendChild(coracao);
    }
}

// Chamar função ao carregar
window.addEventListener('load', gerarCoracoes);

// Função para mostrar conteúdo
function mostrarConteudo() {
    console.log('Botão Sim clicado!');
    entrada.style.opacity = '0';
    setTimeout(() => {
        entrada.style.display = 'none';
        conteudo.classList.remove('oculto');
    }, 1000);
}

// Função para rejeitar
function rejeitar() {
    console.log('Botão Não clicado!');
    alert('Ah, que pena! Mas eu ainda te amo. 😢');
    // Opcional: location.reload(); para recarregar
}

// Eventos dos botões
simBtn.addEventListener('click', mostrarConteudo);
naoBtn.addEventListener('click', rejeitar);