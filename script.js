document.addEventListener('DOMContentLoaded', function() {
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = navMenu.querySelectorAll('a');
    
    // Lista de todos os elementos que terão o efeito reveal
    const revealElements = document.querySelectorAll('.reveal');

    // --- FUNÇÕES DE INTERAÇÃO (HEADER E SCROLL) ---

    // 1. Efeito de Mudar o Header ao Scrollar
    function toggleHeaderClass() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', toggleHeaderClass);
    // Chama ao carregar para caso a página não comece no topo
    toggleHeaderClass();


    // 2. Menu Hamburger (Responsividade Mobile)
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        // Alterna entre o ícone de menu e o 'X'
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // 3. Fechar o menu ao clicar em um link (para scroll suave)
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.querySelector('i').classList.remove('fa-times');
                menuToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    // 4. Implementação de Scroll Suave (com foco na seção)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            // Usando o elemento alvo para scroll suave
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
            
            // Corrige o bug de sobreposição do header fixo
            const topOfElement = document.querySelector(targetId).offsetTop - header.offsetHeight;
            window.scrollTo({
                top: topOfElement,
                behavior: 'smooth'
            });
        });
    });


    // --- FUNÇÃO REVEAL ON SCROLL (NOVO CÓDIGO) ---

    function checkReveal() {
        const windowHeight = window.innerHeight;
        
        revealElements.forEach(element => {
            // Obtém a posição do elemento em relação à viewport
            const elementTop = element.getBoundingClientRect().top;
            
            // 150px de offset para o elemento aparecer um pouco antes
            const revealPoint = 150; 

            // Se o topo do elemento estiver dentro da viewport (considerando o offset)
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
            // Opcional: Para resetar a animação ao subir o scroll
            // else {
            //     element.classList.remove('active');
            // }
        });
    }

    // Adiciona o listener de scroll e chama a função de checagem
    window.addEventListener('scroll', checkReveal);
    // Chama a função uma vez no carregamento para elementos que já estão na tela
    checkReveal();
});