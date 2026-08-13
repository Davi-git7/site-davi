/* ===================================
   PORTFÓLIO - SCRIPT PRINCIPAL
   Todas as interações em um só arquivo
=================================== */

(function() {
    'use strict';

    /* ===================================
       1. MENU MOBILE (Interação Obrigatória 1)
    =================================== */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav__link');

    function toggleMenu() {
        const isOpen = navMenu.classList.toggle('nav__menu--open');
        navToggle.classList.toggle('nav__toggle--active');
        navToggle.setAttribute('aria-expanded', isOpen);
        navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    }

    navToggle.addEventListener('click', toggleMenu);

    // Fecha o menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('nav__menu--open')) {
                toggleMenu();
            }
        });
    });

    /* ===================================
       2. FILTRO DE PROJETOS (Interação Obrigatória 2)
    =================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Atualiza estado dos botões
            filterButtons.forEach(btn => {
                btn.classList.remove('filter-btn--active');
                btn.setAttribute('aria-selected', 'false');
            });
            button.classList.add('filter-btn--active');
            button.setAttribute('aria-selected', 'true');

            const filter = button.dataset.filter;

            // Filtra os cards com animação
            projectCards.forEach(card => {
                const category = card.dataset.category;
                card.classList.remove('fade-in');

                if (filter === 'todos' || category === filter) {
                    card.classList.remove('hidden');
                    // Força reflow para reiniciar animação
                    void card.offsetWidth;
                    card.classList.add('fade-in');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    /* ===================================
       3. TEMA CLARO/ESCURO (Interação Obrigatória 3)
    =================================== */
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    // Carrega tema salvo ou usa preferência do sistema
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    html.setAttribute('data-theme', initialTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    /* ===================================
       4. TYPEWRITER EFFECT (Interação Extra 1)
    =================================== */
    const typewriterEl = document.getElementById('typewriter');
    const phrases = [
        'Desenvolvedor Full Stack',
        'Designer de Interfaces',
        'Estudante de Engenharia da Computação',
        'Criador de Experiências Digitais'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 2000; // Pausa antes de apagar
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(typeEffect, typeSpeed);
    }

    typeEffect();

    /* ===================================
       5. CONTADORES ANIMADOS (Interação Extra 2)
    =================================== */
    const counters = document.querySelectorAll('.stat__number');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;

        counters.forEach(counter => {
            const target = parseInt(counter.dataset.target);
            const duration = 1500;
            const stepTime = 30;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            const update = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target + '+';
                    clearInterval(update);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, stepTime);
        });
    }

    /* ===================================
       6. REVEAL ON SCROLL + BARRA DE PROGRESSO + HEADER (Interação Extra 3)
    =================================== */
    const revealElements = document.querySelectorAll('.reveal');
    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const statsSection = document.querySelector('.about__stats');

    // Intersection Observer para reveal
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal--visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Observer separado para contadores
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }

    // Scroll listener para header, barra de progresso e back-to-top
    function handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;

        // Barra de progresso
        scrollProgress.style.width = scrollPercent + '%';

        // Header com sombra
        if (scrollTop > 20) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }

        // Botão back-to-top
        if (scrollTop > 400) {
            backToTop.classList.add('back-to-top--visible');
        } else {
            backToTop.classList.remove('back-to-top--visible');
        }
    }

    // Throttle para performance
    let scrollTicking = false;
    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(() => {
                handleScroll();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ===================================
       7. VALIDAÇÃO DO FORMULÁRIO (Interação Extra)
    =================================== */
    const form = document.getElementById('contactForm');
    const nomeInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    const mensagemInput = document.getElementById('mensagem');
    const sucessoEl = document.getElementById('sucesso');

    function validarCampo(input, errorEl, mensagem) {
        if (!input.checkValidity()) {
            input.classList.add('error');
            errorEl.textContent = mensagem;
            return false;
        } else {
            input.classList.remove('error');
            errorEl.textContent = '';
            return true;
        }
    }

    // Validação em tempo real (ao sair do campo)
    nomeInput.addEventListener('blur', () => {
        validarCampo(nomeInput, document.getElementById('erroNome'),
            'Por favor, informe seu nome (mínimo 2 caracteres).');
    });

    emailInput.addEventListener('blur', () => {
        validarCampo(emailInput, document.getElementById('erroEmail'),
            'Por favor, informe um e-mail válido.');
    });

    mensagemInput.addEventListener('blur', () => {
        validarCampo(mensagemInput, document.getElementById('erroMensagem'),
            'A mensagem deve ter pelo menos 10 caracteres.');
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nomeValido = validarCampo(nomeInput,
            document.getElementById('erroNome'),
            'Por favor, informe seu nome (mínimo 2 caracteres).');
        const emailValido = validarCampo(emailInput,
            document.getElementById('erroEmail'),
            'Por favor, informe um e-mail válido.');
        const mensagemValida = validarCampo(mensagemInput,
            document.getElementById('erroMensagem'),
            'A mensagem deve ter pelo menos 10 caracteres.');

        if (nomeValido && emailValido && mensagemValida) {
            sucessoEl.textContent = '✓ Mensagem enviada com sucesso! Retornarei em breve.';
            sucessoEl.classList.add('show');
            form.reset();

            setTimeout(() => {
                sucessoEl.classList.remove('show');
            }, 5000);
        }
    });

})();
