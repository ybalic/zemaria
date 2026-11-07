/**
 * ============================================================================
 * 🎀 CONFIGURAÇÃO DA PRESSEL — PINK GLAM PREMIUM
 * Edite os links e configurações abaixo de forma simples e rápida!
 * ============================================================================
 */

const CONFIG = {
  // 🔗 1. BOTÃO PRINCIPAL: PRÉVIAS TELEGRAM
  // Substitua pela URL do seu canal do Telegram ou bot:
  linkTelegramPrevias: "https://t.me/+-f7IgkTbBX03MTdh",

  // 🔗 2. BOTÃO VIP: CONTEÚDO EXCLUSIVO
  // Substitua pela URL da sua área VIP, plataforma (Privacy, OnlyFans, Close Friends, etc.) ou checkout:
  linkConteudoExclusivo: "https://t.me/zezemariabot?start=pressel",

  // 🔗 3. BOTÃO ALTERNATIVO: NÃO TEM TELEGRAM?
  // Pode ser o link direto do WhatsApp, formulário ou acionar o popup modal interativo:
  linkNaoTemTelegram: "https://link.syncpayments.com.br/tdpO9O",

  // Opções extras para o Modal "Não tem Telegram"
  linkWhatsappSuporte: "https://link.syncpayments.com.br/tdpO9O",
  linkNavegadorWeb: "https://link.syncpayments.com.br/tdpO9O",

  // ⚙️ COMPORTAMENTO DO BOTÃO 3:
  // Se for "modal": abre uma janelinha com opções (WhatsApp / Navegador).
  // Se for "redirect": redireciona direto para o linkNaoTemTelegram.
  modoBotao3: "modal",

  // 🎯 RASTREAMENTO E UTMs:
  // Se true, repassa automaticamente todos os parâmetros de anúncio da URL atual (ex: ?utm_source=fb&utm_campaign=xyz)
  // para os links de destino, garantindo que o seu rastreamento no checkout/Telegram não seja perdido!
  preservarUTMs: true,

  // 👥 CONTADOR DE PESSOAS ONLINE:
  onlineMin: 154,
  onlineMax: 218
};

// ============================================================================
// LÓGICA DO SISTEMA (NÃO É NECESSÁRIO MODIFICAR ABAIXO, MAS PODE SE QUISER)
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  initLinks();
  initOnlineCounter();
  initModal();
  initDecorativeSparkles();
});

/**
 * Anexa os links e preserva os parâmetros UTM da URL
 */
function initLinks() {
  const btnTelegram = document.getElementById("btn-telegram");
  const btnExclusivo = document.getElementById("btn-exclusivo");
  const btnAlternativo = document.getElementById("btn-alternativo");
  const modalBtnWa = document.getElementById("modal-btn-wa");
  const modalBtnBrowser = document.getElementById("modal-btn-browser");

  // Captura os parâmetros da URL atual (UTMs, SRC, etc.)
  const currentParams = window.location.search;

  function formatUrl(baseUrl) {
    if (!baseUrl || baseUrl.startsWith("#") || baseUrl.startsWith("javascript:")) return baseUrl;
    if (!CONFIG.preservarUTMs || !currentParams) return baseUrl;

    try {
      const url = new URL(baseUrl, window.location.origin);
      const searchParams = new URLSearchParams(window.location.search);

      searchParams.forEach((value, key) => {
        url.searchParams.set(key, value);
      });

      return url.toString();
    } catch (e) {
      // Fallback caso a URL seja relativa ou protocolo customizado
      const separator = baseUrl.includes("?") ? "&" : "?";
      return baseUrl + separator + currentParams.replace(/^\?/, "");
    }
  }

  // 1. Botão Telegram
  if (btnTelegram) {
    btnTelegram.href = formatUrl(CONFIG.linkTelegramPrevias);
    btnTelegram.addEventListener("click", () => trackClick("Telegram_Previas"));
  }

  // 2. Botão Conteúdo Exclusivo
  if (btnExclusivo) {
    btnExclusivo.href = formatUrl(CONFIG.linkConteudoExclusivo);
    btnExclusivo.addEventListener("click", () => trackClick("Conteudo_Exclusivo_VIP"));
  }

  // 3. Botão Não Tem Telegram
  if (btnAlternativo) {
    if (CONFIG.modoBotao3 === "modal") {
      btnAlternativo.addEventListener("click", (e) => {
        e.preventDefault();
        trackClick("Modal_Nao_Tem_Telegram_Open");
        openModal();
      });
    } else {
      btnAlternativo.href = formatUrl(CONFIG.linkNaoTemTelegram);
      btnAlternativo.addEventListener("click", () => trackClick("Nao_Tem_Telegram_Direct"));
    }
  }

  // Links do Modal
  if (modalBtnWa) {
    modalBtnWa.href = formatUrl(CONFIG.linkWhatsappSuporte);
    modalBtnWa.addEventListener("click", () => trackClick("Modal_Click_WhatsApp"));
  }

  if (modalBtnBrowser) {
    modalBtnBrowser.href = formatUrl(CONFIG.linkNavegadorWeb);
    modalBtnBrowser.addEventListener("click", () => trackClick("Modal_Click_Navegador"));
  }
}

/**
 * Função utilitária para registrar cliques (compatível com Pixel do Facebook e Google Analytics)
 */
function trackClick(label) {
  // Facebook Pixel / Meta Ads
  if (typeof fbq === "function") {
    fbq("trackCustom", "Presell_Click", { button: label });
  }

  // Google Analytics / GA4
  if (typeof gtag === "function") {
    gtag("event", "presell_click", { event_label: label });
  }

  console.log(`[PRESSel Track] Clique registrado: ${label}`);
}

/**
 * Contador de pessoas online com flutuação natural
 */
function initOnlineCounter() {
  const counterEl = document.getElementById("online-counter");
  if (!counterEl) return;

  let currentCount = Math.floor(
    Math.random() * (CONFIG.onlineMax - CONFIG.onlineMin + 1) + CONFIG.onlineMin
  );
  counterEl.textContent = currentCount;

  setInterval(() => {
    // Variação de -3 a +4 para simular visitantes em tempo real
    const delta = Math.floor(Math.random() * 8) - 3;
    currentCount = Math.min(CONFIG.onlineMax, Math.max(CONFIG.onlineMin, currentCount + delta));
    counterEl.textContent = currentCount;
  }, 4500);
}

/**
 * Gerenciador da Janela Modal / Opção B
 */
function initModal() {
  const modalOverlay = document.getElementById("modal-overlay");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  if (!modalOverlay) return;

  window.openModal = function () {
    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  window.closeModal = function () {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
  };

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // Fecha com a tecla ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
      closeModal();
    }
  });
}

/**
 * Pequeno efeito de estrelas de brilho clicáveis / interativas
 */
function initDecorativeSparkles() {
  document.addEventListener("click", (e) => {
    // Apenas se o clique não for num link de saída
    if (e.target.closest("a") || e.target.closest("button")) return;

    createMiniSparkle(e.clientX, e.clientY);
  });

  function createMiniSparkle(x, y) {
    const sparkle = document.createElement("div");
    sparkle.className = "click-sparkle";
    sparkle.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff" style="filter: drop-shadow(0 0 6px #ff2a85);">
        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"/>
      </svg>
    `;
    sparkle.style.position = "fixed";
    sparkle.style.left = `${x - 10}px`;
    sparkle.style.top = `${y - 10}px`;
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "9999";
    sparkle.style.transition = "transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.6s ease";
    sparkle.style.transform = "scale(0) rotate(0deg)";
    sparkle.style.opacity = "1";

    document.body.appendChild(sparkle);

    requestAnimationFrame(() => {
      sparkle.style.transform = "scale(1.4) rotate(45deg) translateY(-15px)";
      sparkle.style.opacity = "0";
    });

    setTimeout(() => {
      sparkle.remove();
    }, 650);
  }
}

