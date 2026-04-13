/* ========================================
   NAVEGAÇÃO
   ======================================== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        if (scrollY >= top && scrollY < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === id) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

/* ========================================
   SCROLL SUAVE
   ======================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            const headerH = window.innerWidth <= 768 ? 65 : 75;
            const pos = target.getBoundingClientRect().top + window.scrollY - headerH;
            window.scrollTo({ top: pos, behavior: 'smooth' });
            closeMobileMenu();
        }
    });
});

/* ========================================
   HEADER SCROLL
   ======================================== */
const topHeader = document.getElementById('topHeader');
window.addEventListener('scroll', () => {
    topHeader.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

/* ========================================
   MENU MOBILE
   ======================================== */
const mobileBtn = document.getElementById('mobileMenuBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('mobileOverlay');
const closeBtn = document.getElementById('sidebarCloseBtn');

function openMobileMenu() {
    sidebar.classList.add('mobile-open');
    mobileBtn.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    sidebar.classList.remove('mobile-open');
    mobileBtn.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

if (mobileBtn) mobileBtn.addEventListener('click', () => {
    sidebar.classList.contains('mobile-open') ? closeMobileMenu() : openMobileMenu();
});

if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);
if (overlay) overlay.addEventListener('click', closeMobileMenu);

document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 1024) closeMobileMenu();
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
});

/* ========================================
   COUNTDOWN TIMER
   ======================================== */
function startCountdown() {
    let hours = 4, minutes = 59, seconds = 59;
    
    const updateDisplay = () => {
        const hEl = document.getElementById('hours');
        const mEl = document.getElementById('minutes');
        const sEl = document.getElementById('seconds');
        const sidebarTimer = document.getElementById('sidebarTimer');
        
        if (hEl) hEl.textContent = hours.toString().padStart(2, '0');
        if (mEl) mEl.textContent = minutes.toString().padStart(2, '0');
        if (sEl) sEl.textContent = seconds.toString().padStart(2, '0');
        if (sidebarTimer) sidebarTimer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    const timer = setInterval(() => {
        if (seconds > 0) {
            seconds--;
        } else {
            if (minutes > 0) {
                minutes--;
                seconds = 59;
            } else {
                if (hours > 0) {
                    hours--;
                    minutes = 59;
                    seconds = 59;
                }
            }
        }
        updateDisplay();
    }, 1000);

    updateDisplay();
}

/* ========================================
   FAQ ACCORDION
   ======================================== */
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
    });
});

/* ========================================
   ANIMAÇÕES SCROLL
   ======================================== */
const observerOptions = { threshold: 0.08, rootMargin: '0px 0px -40px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

function initScrollAnimations() {
    const els = document.querySelectorAll(
        '.problem-card, .solution-card, .benefit-card, .testimonial-card, .faq-item, .stat-item'
    );
    els.forEach((el, idx) => {
        el.classList.add('fade-in');
        el.classList.add(`fade-in-delay-${(idx % 4) + 1}`);
        observer.observe(el);
    });
}

/* ========================================
   CONTADORES
   ======================================== */
function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                let current = 0;
                const step = target / 30;
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        el.textContent = target;
                        clearInterval(timer);
                    } else {
                        el.textContent = Math.floor(current);
                    }
                }, 40);
                obs.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => obs.observe(c));
}

/* ========================================
   QUIZ
   ======================================== */
const quizData = [
    {
        question: "Qual é a principal característica do seu pet?",
        options: [
            { text: "Muito energético, não para quieto", type: "energico" },
            { text: "Destrói tudo quando fica sozinho", type: "destruidor" },
            { text: "Parece entediado, dorme demais", type: "entediado" },
            { text: "Ansioso, late muito", type: "ansioso" }
        ]
    },
    {
        question: "Qual material você tem mais em casa?",
        options: [
            { text: "Garrafas PET", type: "pet" },
            { text: "Meias e tecidos velhos", type: "tecido" },
            { text: "Caixas de papelão", type: "caixa" },
            { text: "Toalhas e panos", type: "toalha" }
        ]
    },
    {
        question: "Quanto tempo você pode dedicar por dia?",
        options: [
            { text: "5-10 minutos", type: "rapido" },
            { text: "15-20 minutos", type: "medio" },
            { text: "30 minutos ou mais", type: "muito" }
        ]
    },
    {
        question: "Qual o tamanho do seu pet?",
        options: [
            { text: "Pequeno (até 10kg)", type: "pequeno" },
            { text: "Médio (10-25kg)", type: "medio" },
            { text: "Grande (acima de 25kg)", type: "grande" }
        ]
    },
    {
        question: "O que mais te preocupa?",
        options: [
            { text: "Móveis destruídos", type: "moveis" },
            { text: "Latidos excessivos", type: "latidos" },
            { text: "Falta de estímulo", type: "estimulo" },
            { text: "Gastos com brinquedos", type: "gastos" }
        ]
    }
];

const quizProfiles = {
    energetico: {
        icon: "⚡", label: "Perfil Identificado",
        title: "Pet Super Energético",
        desc: "Seu pet tem energia de sobra! Ele precisa de brinquedos que cansam fisicamente e mentalmente.",
        recommendation: "Garrafa PET com Ração + Caça ao Tesouro - Estimulam o faro e gastam energia!",
        color: "orange"
    },
    destruidor: {
        icon: "🦴", label: "Perfil Identificado",
        title: "Pet Destruidor",
        desc: "Seu pet destrói tudo por tédio ou ansiedade. Ele precisa de desafios mentais!",
        recommendation: "Caixa Surpresa + Copos Escondidos - Desafiam a mente e reduzem a destruição!",
        color: "blue"
    },
    entediado: {
        icon: "😴", label: "Perfil Identificado",
        title: "Pet Entediado",
        desc: "Seu pet parece desanimado e sem interesse. Ele precisa de novidades!",
        recommendation: "Toalha com Petiscos + Corda Caseira - Novas experiências divertidas!",
        color: "purple"
    },
    ansioso: {
        icon: "😰", label: "Perfil Identificado",
        title: "Pet Ansioso",
        desc: "Seu pet fica ansioso quando você sai. Ele precisa se distrair!",
        recommendation: "Meia com Garrafa + Garrafa PET - Barulhos e desafios que acalmam!",
        color: "green"
    }
};

let currentQuestion = 0;
let answers = {};

function startQuiz() {
    currentQuestion = 0;
    answers = {};
    document.getElementById('quizStart').style.display = 'none';
    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('quizQuestionArea').style.display = 'block';
    renderQuestion();
}

function renderQuestion() {
    const q = quizData[currentQuestion];
    document.getElementById('quizProgressFill').style.width = ((currentQuestion) / quizData.length * 100) + '%';
    document.getElementById('quizCounter').textContent = `Pergunta ${currentQuestion + 1} de ${quizData.length}`;
    document.getElementById('quizQuestionText').textContent = q.question;

    const opts = document.getElementById('quizOptions');
    opts.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.innerHTML = `<span class="quiz-option-letter">${letters[i]}</span><span>${opt.text}</span>`;
        btn.addEventListener('click', () => selectAnswer(opt.type, btn));
        opts.appendChild(btn);
    });
}

function selectAnswer(type, btn) {
    answers[currentQuestion] = type;
    document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
    btn.classList.add('selected');
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            renderQuestion();
        } else {
            showResult();
        }
    }, 400);
}

function showResult() {
    document.getElementById('quizQuestionArea').style.display = 'none';
    document.getElementById('quizResult').style.display = 'block';

    // Perfil dominante (primeira resposta)
    const firstAnswer = answers[0];
    const profile = quizProfiles[firstAnswer] || quizProfiles.energetico;

    document.getElementById('quizResultIcon').textContent = profile.icon;
    document.getElementById('quizResultLabel').textContent = profile.label;
    document.getElementById('quizResultTitle').textContent = profile.title;
    document.getElementById('quizResultDesc').textContent = profile.desc;
    document.getElementById('quizRecommendation').textContent = profile.recommendation;

    document.getElementById('quizProgressFill').style.width = '100%';
}

const quizStartBtn = document.getElementById('quizStartBtn');
if (quizStartBtn) quizStartBtn.addEventListener('click', startQuiz);

const quizRetakeBtn = document.getElementById('quizRetake');
if (quizRetakeBtn) {
    quizRetakeBtn.addEventListener('click', () => {
        document.getElementById('quizResult').style.display = 'none';
        document.getElementById('quizStart').style.display = 'block';
    });
}

/* ========================================
   BOTÃO COMPRAR
   ======================================== */
const btnComprar = document.getElementById('btnComprar');
if (btnComprar) {
    btnComprar.addEventListener('click', () => {
        alert('🎉 Redirecionando para o pagamento...\n\nEm produção, este botão levaria ao checkout.\n\nValor: R$ 19,90\nAcesso: Imediato\nTipo: Pagamento único');
    });
}

/* ========================================
   PARTÍCULAS
   ======================================== */
function createParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;
    const isMobile = window.innerWidth <= 768;
    const count = isMobile ? 8 : 15;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 8 + 's';
        p.style.animationDuration = (6 + Math.random() * 6) + 's';
        const size = isMobile ? (3 + Math.random() * 2) : (4 + Math.random() * 3);
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.opacity = 0.2 + Math.random() * 0.4;
        container.appendChild(p);
    }
}

/* ========================================
   INICIALIZAÇÃO
   ======================================== */
document.addEventListener('DOMContentLoaded', () => {
    updateActiveNav();
    animateCounters();
    initScrollAnimations();
    createParticles();
    startCountdown();

    const headerH = document.getElementById('topHeader')?.offsetHeight || 70;
    document.documentElement.style.scrollPaddingTop = headerH + 'px';

    console.log('%c🐾 Pet Ansiedade Zero', 'font-size:24px;font-weight:bold;color:#f97316;');
    console.log('%cTransformando a vida de pets e tutores', 'font-size:14px;color:#475569;');
});