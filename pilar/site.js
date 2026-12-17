const whatsappMessage = "Olá, PILAR! Gostaria de conversar sobre um projeto para meu negócio.";

function whatsappLink(message) {
  return "https://wa.me/5561991025786?text=" + encodeURIComponent(message);
}

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = whatsappLink(whatsappMessage);
});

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

const legal = {
  privacy: ["Política de Privacidade", "A política definitiva será disponibilizada antes do lançamento. Ao escolher o WhatsApp, você abre uma conversa diretamente no aplicativo."],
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

if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const portfolioObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add("entered");
      observer.unobserve(target);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".portfolio-card").forEach((card) => portfolioObserver.observe(card));
}
