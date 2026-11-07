# 🎀 PRESSel PREMIUM — PINK GLAM & Y2K EDITORIAL DESIGN

Landing page de redirecionamento (**pressel**) de altíssima conversão com estética **Pink Glam / Y2K / Fashion Editorial**, desenvolvida com layout mobile-first, fotografia em destaque, tipografia de alto impacto e 3 botões de ação ultra-estilizados.

---

## 📁 Estrutura de Arquivos

```
📂 zé pressel/
 ├── 📄 index.html      # Estrutura principal da landing page
 ├── 🎨 style.css       # Estilos visuais Y2K, grain, gradientes e animações
 ├── ⚡ script.js       # Configuração rápida dos links, UTMs e interações
 ├── 🖼️ foto.jpg        # Fotografia original em alta definição
 ├── 🖼️ foto-opt.png    # Versão otimizada da foto para carregamento ultrarrápido
 └── 📘 README.md       # Guia completo de configuração e uso
```

---

## ⚡ Como Alterar os Links de Acesso (Super Fácil)

Abra o arquivo **`script.js`** com qualquer editor de texto (Bloco de Notas, VS Code, etc.). Logo nas primeiras linhas você encontrará o bloco de configuração:

```javascript
const CONFIG = {
  // 🔗 1. BOTÃO PRINCIPAL: PRÉVIAS TELEGRAM
  linkTelegramPrevias: "https://t.me/seucanal",

  // 🔗 2. BOTÃO VIP: CONTEÚDO EXCLUSIVO
  linkConteudoExclusivo: "https://seucheckoutvip.com/acesso-completo",

  // 🔗 3. BOTÃO ALTERNATIVO: NÃO TEM TELEGRAM?
  linkNaoTemTelegram: "https://wa.me/5500000000000?text=Olá!%20Quero%20acesso.",

  // Links do Modal Interativo
  linkWhatsappSuporte: "https://wa.me/5500000000000?text=Olá!%20Quero%20receber%20pelo%20WhatsApp.",
  linkNavegadorWeb: "https://seucheckoutvip.com/acesso-direto",

  // Modo do Botão 3: "modal" (abre janela de escolha) ou "redirect" (vai direto)
  modoBotao3: "modal", 

  // Rastreamento UTM automático (mantém as tags do tráfego pago)
  preservarUTMs: true
};
```

Basta substituir os links pelos seus endereços reais e salvar!

---

## ✨ Recursos de Destaque Inclusos

1. **Estética Pink Glam & Y2K**:
   - Fundo em rosa pink, pastel e magenta com textura analógica de grão (*film grain*).
   - Tipografia editorial pesada: **"ESCOLHA SEU ACESSO"** com blocos tipográficos sobrepostos, contornos pretos e estética de adesivo/revista.
   - Detalhes de adesivos (*stickers*) com bordas pretas grossas e sombras brutalistas 3D (*drop shadows* offset).
   - Estrelas metalizadas de 4 pontas (*chrome sparkles*) com animação sutil de brilho e flutuação.

2. **Head Hero com Foto Principal**:
   - Fotografia integrada ao fundo com halo de luz magenta.
   - Selos decorativos: `🔥 100% EXCLUSIVO` e `PERFIL OFICIAL ✓`.
   - Carregamento duplo inteligente: versão ultraleve otimizada (430KB) com fallback para o arquivo original.

3. **Os 3 Botões de Conversão**:
   - **Botão 1 (Prévias Telegram)**: Rosa pink vibrante com selo *GRÁTIS*, ícone oficial e animação contínua de pulso.
   - **Botão 2 (Conteúdo Exclusivo)**: Magenta escuro de luxo com selo *VIP 🔥*, ícone dourado e brilho sutil.
   - **Botão 3 (Não Tem Telegram?)**: Branco com texto rosa pink e opção de abrir modal com WhatsApp e Navegador.

4. **Preservação Automática de UTMs**:
   - Se o visitante vier de um anúncio com parâmetros (ex: `site.com/?utm_source=meta&utm_campaign=natal`), ao clicar em qualquer botão, essas tags são **automaticamente repassadas** para o link final, sem quebrar o rastreamento do tráfego pago.

5. **Prova Social Dinâmica**:
   - Contador de pessoas online em tempo real com oscilação orgânica programada.

6. **100% Responsivo & Mobile-First**:
   - Otimizado especificamente para telas de smartphones (iPhone, Samsung, etc.), sem rolagem lateral e com tempo de resposta instantâneo.
   - No desktop, apresenta uma moldura editorial elegante estilo dispositivo mobile.

---

## 🚀 Como Publicar na Internet (Hospedagem Gratuita)

Você pode subir esta página gratuitamente em qualquer uma das seguintes opções:

- **Vercel**: Basta arrastar a pasta do projeto ou conectar ao GitHub (`vercel deploy`).
- **Cloudflare Pages**: Arraste a pasta diretamente no painel do Cloudflare Pages.
- **Netlify**: Arraste e solte a pasta na área de Drop do Netlify.
- **Hospedagem Tradicional (cPanel / Hostinger / KingHost)**: Suba os arquivos para a pasta `public_html` via Gerenciador de Arquivos ou FTP.

---

Desenvolvido para máxima performance, retenção e conversão visual! 💖✨

