// código javascript para que o botão de menu hamburguer funcione corretamente
document.addEventListener('DOMContentLoaded', () => {
    // Seleção pelos IDs do seu HTML
    const menuToggle = document.getElementById('menuToggle');
    const menuNav = document.getElementById('menuNav');

    // Trava de segurança
    if (!menuToggle || !menuNav) {
        console.error("Erro: Não foi possível encontrar #menuToggle ou #menuNav.");
        return;
    }

    // Função auxiliar para alternar o estado do menu
    function alternarMenu() {
        const estaAberto = menuNav.classList.toggle('active');
        menuToggle.classList.toggle('active');
        
        // Atualiza a acessibilidade (leitores de tela)
        menuToggle.setAttribute('aria-expanded', estaAberto);
    }

    // Função auxiliar para fechar o menu
    function fecharMenu() {
        if (menuNav.classList.contains('active')) {
            menuNav.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    }

    // 1. Abrir/Fechar ao clicar no botão
    menuToggle.addEventListener('click', (event) => {
        event.stopPropagation(); // Impede que o clique feche o menu imediatamente
        alternarMenu();
    });

    // 2. Fechar ao clicar em qualquer lugar FORA do menu ou botão
    document.addEventListener('click', (event) => {
        const clicouNoMenu = menuNav.contains(event.target);
        const clicouNoBotao = menuToggle.contains(event.target);

        if (!clicouNoMenu && !clicouNoBotao) {
            fecharMenu();
        }
    });

    // 3. Fechar ao clicar em qualquer um dos links do menu
    const linksInternos = menuNav.querySelectorAll('a');
    linksInternos.forEach(link => {
        link.addEventListener('click', () => {
            fecharMenu();
        });
    });
});