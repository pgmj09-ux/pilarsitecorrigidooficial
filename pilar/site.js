const whatsappMessage = "Olá, PILAR! Gostaria de conversar sobre um projeto para meu negócio.";

function whatsappLink(message) {
  return "https://wa.me/5561991025786?text=" + encodeURIComponent(message);
}

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = whatsappLink(whatsappMessage);
});

const services = [
  {
    title: "Criação de sites",
    summary: "Sites exclusivos, modernos e desenvolvidos de acordo com a identidade e as necessidades de cada negócio.",
    features: ["Design exclusivo e responsivo", "Integração com WhatsApp e formulários", "Domínio e hospedagem", "SEO básico"],
    icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-14 5 2 2-2 2m5 0h4"/>'
  },
  {
    title: "Visibilidade no Google",
    summary: "Ajudamos sua empresa a construir uma presença mais completa nas buscas locais e no Google Maps.",
    features: ["Perfil da Empresa no Google", "Google Maps", "Google Search Console", "Otimização para buscas locais"],
    icon: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>'
  },
  {
    title: "Identidade digital",
    summary: "Construímos uma comunicação visual coerente, profissional e alinhada à essência do seu negócio.",
    features: ["Paleta de cores", "Tipografia", "Identidade visual", "E-mail profissional"],
    icon: '<path d="m12 3 9 5-9 5-9-5 9-5Zm9 9-9 5-9-5m18 4-9 5-9-5"/>'
  },
  {
    title: "Manutenção e suporte",
    summary: "Cuidamos da estrutura digital da sua empresa para mantê-la segura, funcional e atualizada.",
    features: ["Backups e atualizações", "Monitoramento", "Relatórios", "Correções técnicas"],
    icon: '<path d="M12 22s7-3 7-9V6l-7-3-7 3v7c0 6 7 9 7 9Z"/><path d="m9 12 2 2 4-4"/>'
  }
];

const dialog = document.querySelector("#info");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCopy = document.querySelector("#dialog-copy");
const dialogList = document.querySelector("#dialog-list");
const dialogCta = document.querySelector("#dialog-cta");
let opener;

function showInfo(trigger, title, copy, features = []) {
  opener = trigger;
  dialogTitle.textContent = title;
  dialogCopy.textContent = copy;
  dialogList.replaceChildren(...features.map((feature) => {
    const item = document.createElement("li");
    item.textContent = feature;
    return item;
  }));
  dialogList.hidden = features.length === 0;
  dialogCta.hidden = features.length === 0;
  dialogCta.href = whatsappLink("Olá, PILAR! Gostaria de saber mais sobre " + title.toLowerCase() + ".");
  dialog.showModal();
}

const serviceGrid = document.querySelector("#service-grid");
const footerServices = document.querySelector("#footer-services");

services.forEach((service, index) => {
  const card = document.createElement("article");
  card.id = "servico-" + (index + 1);
  card.className = "service-card";
  card.innerHTML = '<div class="service-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
    service.icon + '</svg></div><h3></h3><p></p><button type="button">Saiba mais <span aria-hidden="true">→</span></button>';
  card.querySelector("h3").textContent = service.title;
  card.querySelector("p").textContent = service.summary;
  const button = card.querySelector("button");
  button.setAttribute("aria-label", "Saiba mais sobre " + service.title.toLowerCase());
  button.addEventListener("click", () => showInfo(button, service.title, service.summary, service.features));
  serviceGrid.append(card);

  const footerLink = document.createElement("a");
  footerLink.href = "#" + card.id;
  footerLink.textContent = service.title;
  footerServices.append(footerLink);
});

const legal = {
  privacy: ["Política de Privacidade", "A política definitiva será disponibilizada antes do lançamento. Nesta demonstração, o formulário não envia nem armazena as informações preenchidas. Ao escolher o WhatsApp, você abre uma conversa diretamente no aplicativo."],
  terms: ["Termos de Serviço", "Os termos definitivos serão disponibilizados antes do lançamento. Escopo, valores, prazos e condições de cada projeto serão informados na proposta comercial."]
};

document.querySelectorAll("[data-legal]").forEach((button) => {
  button.addEventListener("click", () => showInfo(button, ...legal[button.dataset.legal]));
});
dialog.addEventListener("close", () => opener?.focus());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("#navigation, .menu-toggle")) closeMenu();
});

const quote = document.querySelector("#quote");
const formStatus = quote.querySelector(".form-status");
quote.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Demonstração concluída. Para receber uma proposta, converse com a PILAR pelo WhatsApp.";
});
quote.addEventListener("input", () => {
  formStatus.textContent = "";
});

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const video = document.querySelector("#hero-video");
const videoToggle = document.querySelector(".video-toggle");
let heroVisible = true;
let userPaused = false;

function updateVideoButton() {
  videoToggle.innerHTML = video.paused
    ? 'Reproduzir vídeo <span aria-hidden="true">▷</span>'
    : 'Pausar vídeo <span aria-hidden="true">Ⅱ</span>';
}

function syncVideo() {
  if (reducedMotion.matches || userPaused || !heroVisible || document.hidden) {
    video.pause();
    return;
  }
  if (!video.hasAttribute("src")) video.src = video.dataset.source;
  video.play().then(() => {
    videoToggle.hidden = reducedMotion.matches;
  }).catch(() => {});
}

videoToggle.addEventListener("click", () => {
  userPaused = !video.paused;
  syncVideo();
});
video.addEventListener("play", updateVideoButton);
video.addEventListener("pause", updateVideoButton);
document.addEventListener("visibilitychange", syncVideo);
reducedMotion.addEventListener("change", () => {
  videoToggle.hidden = reducedMotion.matches;
  syncVideo();
});

const heroObserver = new IntersectionObserver(([entry]) => {
  heroVisible = entry.isIntersecting;
  syncVideo();
});
heroObserver.observe(document.querySelector(".hero"));

const timelineObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("arrived");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.25 });
document.querySelectorAll(".timeline li").forEach((step) => timelineObserver.observe(step));

const wave = document.querySelector(".wave");
let waveVisible = false;
let waveGradient;
let waveUnavailable = false;

function syncWave() {
  const shouldPlay = waveVisible && !document.hidden && !reducedMotion.matches;
  if (!shouldPlay) {
    waveGradient?.stop();
    wave.hidden = reducedMotion.matches;
    return;
  }

  wave.hidden = false;
  if (waveUnavailable) return;
  if (!waveGradient) {
    const canvas = document.createElement("canvas");
    wave.append(canvas);
    try {
      waveGradient = new Gradient(canvas, ["#43694b", "#7fa469", "#293e30", "#426344", "#9db557", "#365147"]);
      new ResizeObserver(() => {
        if (canvas.clientWidth && canvas.clientHeight) waveGradient.resize();
      }).observe(wave);
    } catch {
      canvas.remove();
      waveUnavailable = true;
      return;
    }
  }
  waveGradient.start();
}

new IntersectionObserver(([entry]) => {
  waveVisible = entry.isIntersecting;
  syncWave();
}).observe(document.querySelector(".difference"));
document.addEventListener("visibilitychange", syncWave);
reducedMotion.addEventListener("change", syncWave);

const processIntro = document.querySelector(".process-intro");
const stats = document.querySelector(".stats");
const localVideo = document.querySelector(".local-video");

function countStatistic(element) {
  const finalText = element.textContent;
  const target = Number(finalText.replace(",", "."));
  const formatter = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  let start;

  function frame(time) {
    start ??= time;
    const progress = Math.min((time - start) / 1150, 1);
    if (progress === 1 || reducedMotion.matches) {
      element.textContent = finalText;
      return;
    }
    element.textContent = formatter.format(target * (1 - (1 - progress) ** 3));
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

if (!reducedMotion.matches) processIntro.classList.add("waiting");

const sectionObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    if (target === processIntro) {
      target.classList.remove("waiting");
      if (!reducedMotion.matches) target.classList.add("entered");
    } else if (!reducedMotion.matches) {
      target.querySelectorAll(".stat-value").forEach(countStatistic);
    }
    observer.unobserve(target);
  });
}, { threshold: 0.12 });
sectionObserver.observe(processIntro);
sectionObserver.observe(stats);

let localVideoVisible = false;
function syncLocalVideo() {
  if (reducedMotion.matches || !localVideoVisible || document.hidden || localVideo.ended) {
    localVideo.pause();
    return;
  }
  if (!localVideo.hasAttribute("src")) localVideo.src = localVideo.dataset.src;
  localVideo.play().catch(() => {});
}

new IntersectionObserver(([entry]) => {
  localVideoVisible = entry.isIntersecting;
  syncLocalVideo();
}).observe(localVideo);
document.addEventListener("visibilitychange", syncLocalVideo);
reducedMotion.addEventListener("change", syncLocalVideo);
