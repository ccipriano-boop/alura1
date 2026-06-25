// Scroll suave para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Manipulação do formulário de contato
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        // Obter valores do formulário
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // Validação básica
        if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
            alert('Por favor, preencha todos os campos!');
            return;
        }
        
        // Simulação de envio
        console.log('Formulário enviado:', { name, email, message });
        alert(`Obrigado, ${name}! Sua mensagem foi recebida. Entraremos em contato em breve!`);
        
        // Limpar formulário
        this.reset();
    });
}

// Adicionar efeito de scroll para navbar
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Intersecção Observer para animações ao entrar na viewport
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.service-card, .about').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Efeito de hover para botões (feedback visual)
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('mouseenter', function () {
        this.style.transform = this.classList.contains('cta-button') 
            ? 'translateY(-2px)' 
            : 'scale(1.05)';
    });
    
    button.addEventListener('mouseleave', function () {
        this.style.transform = 'none';
    });
});

// Função para obter hora e saudação personalizada
function getGreeting() {
    const hour = new Date().getHours();
    
    if (hour < 12) {
        return 'Bom dia';
    } else if (hour < 18) {
        return 'Boa tarde';
    } else {
        return 'Boa noite';
    }
}

// Log no console com saudação
console.log(`${getGreeting()}! Bem-vindo ao console do desenvolvedor.`);
console.log('Página carregada com sucesso!');