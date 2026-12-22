/**
 * ZÉ MARIA — RED DARK PREMIUM LANDING PAGE
 * Script leve: Partículas atmosféricas e interações
 */

// ==========================================================================
// CONFIGURAÇÃO DOS LINKS
// (Você também pode alterar diretamente os atributos href no index.html)
// ==========================================================================
const LINKS_CONFIG = {
  telegram: "https://api.horsebot.com.br/l/sd0724?utm_source=bio&utm_medium=link&utm_campaign=organico", // Substitua pelo seu link do Telegram
  whatsapp: "https://wa.me/5561982386421?text=Oi%20Z%C3%A9%20vim%20do%20Instagram!", // Substitua pelo seu link do WhatsApp
  privacy: "https://pay.orionbot.space/p/ze-maria-5119", // Substitua pelo seu link da Privacy
};

document.addEventListener("DOMContentLoaded", () => {
  initLinks();
  initParticles();
  initButtonFeedback();
});

/**
 * Atualiza os links dos botões se configurados no objeto LINKS_CONFIG
 */
function initLinks() {
  const btnTelegram = document.getElementById("btn-telegram");
  const btnWhatsapp = document.getElementById("btn-whatsapp");
  const btnPrivacy = document.getElementById("btn-privacy");

  if (btnTelegram && LINKS_CONFIG.telegram && LINKS_CONFIG.telegram !== "SEU_LINK_DO_TELEGRAM") {
    btnTelegram.setAttribute("href", LINKS_CONFIG.telegram);
  }

  if (btnWhatsapp && LINKS_CONFIG.whatsapp && LINKS_CONFIG.whatsapp !== "SEU_LINK_DO_WHATSAPP") {
    btnWhatsapp.setAttribute("href", LINKS_CONFIG.whatsapp);
  }

  if (btnPrivacy && LINKS_CONFIG.privacy) {
    btnPrivacy.setAttribute("href", LINKS_CONFIG.privacy);
  }

  // Feedback amigável se os links ainda forem os placeholders padrão
  [btnTelegram, btnWhatsapp, btnPrivacy].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener("click", (e) => {
      const href = btn.getAttribute("href");
      if (href === "SEU_LINK_DO_TELEGRAM" || href === "SEU_LINK_DO_WHATSAPP") {
        e.preventDefault();
        console.warn(`[Zé Maria Page] Configure seu link real em index.html ou script.js para: ${href}`);
        alert(`Por favor, configure o seu link de destino no arquivo index.html (substituindo ${href}).`);
      }
    });
  });
}

/**
 * Feedback tátil ao tocar/clicar nos botões
 */
function initButtonFeedback() {
  const buttons = document.querySelectorAll(".btn-card");

  buttons.forEach((btn) => {
    btn.addEventListener("touchstart", () => {
      btn.style.transform = "translateY(1px) scale(0.985)";
    }, { passive: true });

    btn.addEventListener("touchend", () => {
      setTimeout(() => {
        btn.style.transform = "";
      }, 150);
    }, { passive: true });
  });
}

/**
 * Sistema de Partículas Discretas (Embers Vermelhas Subterrâneas)
 * Altamente otimizado: 25 partículas, desativação em segundo plano.
 */
function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let animationFrameId = null;
  let isTabActive = true;

  const PARTICLE_COUNT = 28;
  const particles = [];

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.scale(dpr, dpr);
  }

  class Particle {
    constructor(initial = false) {
      this.reset(initial);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 10;
      this.size = Math.random() * 2 + 0.8;
      this.speedY = Math.random() * 0.45 + 0.2;
      this.speedX = (Math.random() - 0.5) * 0.25;
      this.baseAlpha = Math.random() * 0.35 + 0.15;
      this.alpha = this.baseAlpha;
      this.pulseSpeed = Math.random() * 0.02 + 0.01;
      this.pulsePhase = Math.random() * Math.PI * 2;
    }

    update() {
      this.y -= this.speedY;
      this.x += this.speedX;

      this.pulsePhase += this.pulseSpeed;
      this.alpha = this.baseAlpha + Math.sin(this.pulsePhase) * 0.1;

      // Se sair pelo topo ou laterais, reinicia
      if (this.y < -15 || this.x < -15 || this.x > width + 15) {
        this.reset(false);
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240, 0, 0, ${Math.max(0, this.alpha)})`;
      ctx.shadowBlur = this.size * 3.5;
      ctx.shadowColor = "#F00000";
      ctx.fill();
    }
  }

  // Inicializa partículas
  function initParticlePool() {
    particles.length = 0;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle(true));
    }
  }

  // Loop de renderização com requestAnimationFrame
  function render() {
    if (!isTabActive) return;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.update();
      p.draw();
    }

    animationFrameId = requestAnimationFrame(render);
  }

  // Event Listeners
  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticlePool();
  });

  // Pausar animação quando a aba não estiver visível (economiza bateria e CPU)
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      isTabActive = false;
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    } else {
      isTabActive = true;
      render();
    }
  });

  // Inicializa
  resizeCanvas();
  initParticlePool();
  render();
}
