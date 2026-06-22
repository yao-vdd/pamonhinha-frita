document.addEventListener("DOMContentLoaded", () => {

    // Inicializa diretamente as animações das habilidades que estão na Home
    triggerSkillsAnimation();

    // ==========================================================================
    // BACKGROUND DE PARTÍCULAS (CANVAS VANILLA)
    // ==========================================================================
    const canvas = document.getElementById("particle-canvas");
    const ctx = canvas.getContext("2d");
    let particlesArray = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.color = Math.random() > 0.5 ? "rgba(0, 243, 255, 0.3)" : "rgba(176, 38, 255, 0.2)";
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
            if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        const numberOfParticles = Math.floor((canvas.width * canvas.height) / 9000);
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particlesArray.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    initParticles();
    animateParticles();

    // ==========================================================================
    // MÉTRICAS DO SISTEMA (SIMULADOR DE CPU & RELÓGIO)
    // ==========================================================================
    const cpuLoad = document.getElementById("cpu-load");
    const systemTime = document.getElementById("system-time");

    setInterval(() => {
        let randomCpu = Math.floor(Math.random() * 12) + 2; 
        cpuLoad.innerText = randomCpu < 10 ? `0${randomCpu}%` : `${randomCpu}%`;
    }, 2000);

    function updateClock() {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        systemTime.innerText = timeStr;
    }
    setInterval(updateClock, 1000);
    updateClock();

    // ==========================================================================
    // NAVEGAÇÃO DE INTERFACE (SPA ROUTER COMPARTIMENTADO)
    // ==========================================================================
    const navButtons = document.querySelectorAll(".nav-btn, .btn-cyber");
    const panels = document.querySelectorAll(".hud-panel");

    navButtons.forEach(btn => {
        btn.addEventListener("click", function(e) {
            e.preventDefault();
            
            let targetId = this.getAttribute("data-target");
            if(!targetId) {
                const href = this.getAttribute("href");
                targetId = href.replace("#", "");
            }

            // Atualiza botões ativos no menu
            document.querySelectorAll(".nav-btn").forEach(n => n.classList.remove("active"));
            const currentNav = document.querySelector(`.nav-btn[data-target="${targetId}"]`);
            if(currentNav) currentNav.classList.add("active");

            // Alterna visibilidade dos painéis holográficos
            panels.forEach(panel => {
                panel.classList.remove("active");
                if (panel.getAttribute("id") === targetId) {
                    panel.classList.add("active");
                    
                    // Se o usuário entrar no painel de habilidades, recarrega a animação das barras
                    if(targetId === "habilidades") {
                        triggerSkillsAnimation();
                    }
                }
            });
        });
    });

    // ==========================================================================
    // ANIMAÇÃO DE MATRIZ DE HABILIDADES
    // ==========================================================================
    function triggerSkillsAnimation() {
        const skillBoxes = document.querySelectorAll(".tech-box");
        skillBoxes.forEach(box => {
            const percentage = box.getAttribute("data-skill");
            const fillBar = box.querySelector(".progress-fill");
            fillBar.style.width = "0%";
            setTimeout(() => {
                fillBar.style.width = `${percentage}%`;
            }, 100);
        });
    }
});