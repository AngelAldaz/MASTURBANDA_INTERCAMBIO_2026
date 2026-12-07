// Los nombres, deseos, imágenes y enlaces se editan en index.html.
// JavaScript solo convierte las tarjetas estáticas en postales interactivas.
const dialog = document.querySelector(".letter-dialog");
const sheet = dialog.querySelector(".letter-sheet");
const closeButton = dialog.querySelector(".close-letter");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeButton;
let openingAnimation;
let closing = false;
let motionPaused = false;

function openLetter(card, button) {
  if (dialog.open || closing) return;
  activeButton = button;
  const name = card.querySelector("h3").textContent;
  dialog.querySelector("#letter-name").textContent = `Soy ${name}.`;
  dialog.querySelector("#letter-signature-name").textContent = name;
  const content = card.querySelector(".card-body").cloneNode(true);
  content.querySelectorAll("h4").forEach((heading) => {
    const replacement = document.createElement("h3");
    replacement.textContent = heading.textContent;
    heading.replaceWith(replacement);
  });
  dialog.querySelector(".letter-content").replaceChildren(content);
  dialog.style.setProperty("--card-accent", getComputedStyle(card).getPropertyValue("--card-accent"));
  const from = button.getBoundingClientRect();
  dialog.showModal();
  document.documentElement.classList.add("letter-open");
  dialog.scrollTop = 0;
  const to = dialog.getBoundingClientRect();
  // La apertura se centra en la ventana visible, no en toda la lista de regalos.
  sheet.style.transformOrigin = `center ${dialog.clientHeight / 2}px`;
  if (!motionPaused) {
    const x = from.left + from.width / 2 - (to.left + to.width / 2);
    const y = from.top + from.height / 2 - (to.top + to.height / 2);
    openingAnimation = sheet.animate([
      { transform: `translate(${x * .6}px, ${y * .6}px) scale(.35) rotateY(-100deg) rotate(-12deg)`, opacity: 0, offset: 0 },
      { transform: "translate(0, 0) scale(.94) rotateY(-25deg) rotate(3deg)", opacity: 1, offset: .55 },
      { transform: "translate(0, 0) scale(1) rotateY(0) rotate(0)", opacity: 1, offset: 1 },
    ], { duration: 1150, easing: "cubic-bezier(.22, .7, .25, 1)" });
    const cover = document.createElement("div");
    cover.className = "letter-cover";
    cover.setAttribute("aria-hidden", "true");
    const sheetStyle = getComputedStyle(sheet);
    const visibleHeight = dialog.clientHeight -
      parseFloat(sheetStyle.borderTopWidth) - parseFloat(sheetStyle.borderBottomWidth);
    cover.style.height = `${Math.max(0, visibleHeight)}px`;
    cover.style.bottom = "auto";
    cover.innerHTML = `<span>Para mi<br>amigo secreto</span>
      <span class="christmas-stamp">
        <svg viewBox="0 0 100 126" aria-hidden="true">
          <rect x="5" y="5" width="90" height="116" rx="2" fill="#377a78"/>
          <path d="M5 99Q29 88 50 99T95 98v23H5Z" fill="#f8edce"/>
          <g fill="#f8edce"><circle cx="18" cy="25" r="2"/><circle cx="77" cy="17" r="1.5"/><circle cx="83" cy="45" r="2"/><circle cx="17" cy="66" r="1.5"/><circle cx="73" cy="79" r="1.5"/></g>
          <path d="M46 88h8v18h-8Z" fill="#9b573e"/>
          <path d="m50 26-18 28h8L24 76h10L17 96q33 10 66 0L66 76h10L60 54h8Z" fill="#a8c18a" stroke="#275b4c" stroke-width="2" stroke-linejoin="round"/>
          <path d="M38 55q12 7 24 0M31 77q19 9 38 0" fill="none" stroke="#f5d17b" stroke-width="3"/>
          <g fill="#d85e4e"><circle cx="46" cy="63" r="4"/><circle cx="59" cy="84" r="4"/><circle cx="35" cy="90" r="3"/></g>
          <path d="m50 14 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#ffd77d"/>
          <path d="M18 112h64" stroke="#377a78" stroke-width="2"/>
        </svg>
      </span>`;
    sheet.append(cover);
    const unfold = cover.animate([
      { transform: "rotateX(0deg)", opacity: 1, offset: 0 },
      { transform: "rotateX(0deg)", opacity: 1, offset: .35 },
      { transform: "rotateX(100deg)", opacity: 1, offset: .85 },
      { transform: "rotateX(110deg)", opacity: 0, offset: 1 },
    ], { duration: 1450, easing: "ease-in-out", fill: "forwards" });
    unfold.finished.then(() => cover.remove()).catch(() => cover.remove());
  }
}

async function closeLetter() {
  if (!dialog.open || closing) return;
  closing = true;
  openingAnimation?.cancel();
  sheet.querySelector(".letter-cover")?.remove();
  if (!motionPaused) {
    const animation = sheet.animate([
      { transform: "scale(1) rotateY(0)", opacity: 1 },
      { transform: "scale(.92) rotateY(12deg)", opacity: 0 },
    ], { duration: 180, easing: "ease-in", fill: "forwards" });
    await animation.finished.catch(() => {});
    animation.cancel();
  }
  dialog.close();
  document.documentElement.classList.remove("letter-open");
  activeButton?.focus({ preventScroll: true });
  closing = false;
}

const peopleGrid = document.querySelector(".people-grid");
const alphabeticalOrder = new Intl.Collator("es", { sensitivity: "base" });
const sortedCards = [...peopleGrid.querySelectorAll(".person-card")].sort((a, b) =>
  alphabeticalOrder.compare(a.querySelector("h3").textContent.trim(), b.querySelector("h3").textContent.trim())
);
peopleGrid.append(...sortedCards);

if (typeof dialog.showModal === "function") {
  document.querySelectorAll(".person-card").forEach((card) => {
    const name = card.querySelector("h3").textContent;
    const button = document.createElement("button");
    button.className = "postcard-front";
    button.type = "button";
    button.setAttribute("aria-label", `Abrir postal de ${name}`);
    button.setAttribute("aria-haspopup", "dialog");
    const top = document.createElement("span");
    top.className = "postcard-top";
    const destination = document.createElement("span");
    destination.className = "postcard-destination";
    destination.textContent = "PARA: MI AMIGO SECRETO";
    const stamp = document.createElement("span");
    stamp.className = "postcard-stamp";
    stamp.setAttribute("aria-hidden", "true");
    stamp.innerHTML = '<svg class="icon brand-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 10h18v4H3zM5 14v7h14v-7M12 10v11M12 10H8a3 3 0 1 1 3-3l1 3Zm0 0h4a3 3 0 1 0-3-3l-1 3Z"/></svg>';
    const stampText = document.createElement("span");
    stampText.textContent = "LA BANDA";
    stamp.append(stampText);
    top.append(destination, stamp);
    const greeting = document.createElement("span");
    greeting.className = "postcard-greeting";
    greeting.textContent = "Aquí van mis deseos…";
    const sender = document.createElement("span");
    sender.className = "postcard-sender";
    const from = document.createElement("span");
    from.textContent = "De:";
    const person = document.createElement("strong");
    person.textContent = name;
    sender.append(from, person);
    const action = document.createElement("span");
    action.className = "postcard-action";
    action.textContent = "Abrir cartita";
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    action.append(arrow);
    button.append(top, greeting, sender, action);
    button.addEventListener("click", () => openLetter(card, button));
    card.prepend(button);
    card.classList.add("is-postcard");
  });
  closeButton.addEventListener("click", closeLetter);
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeLetter();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) closeLetter();
  });
}

// Ambiente navideño: nieve ligera en canvas, luces y control de movimiento.
const lights = document.createElement("div");
lights.className = "light-string";
lights.setAttribute("aria-hidden", "true");
for (let i = 0; i < 19; i++) {
  const bulb = document.createElement("span");
  bulb.style.setProperty("--i", i);
  lights.append(bulb);
}
document.body.prepend(lights);

const canvas = document.querySelector(".snowfall");
const context = canvas.getContext("2d");
let flakes = [];
let snowFrame;
let previousTime = 0;
let snowWidth = 0;
let snowHeight = 0;
function resizeSnow() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const bounds = canvas.getBoundingClientRect();
  const width = bounds.width;
  const height = bounds.height;
  const pixelWidth = Math.round(width * dpr);
  const pixelHeight = Math.round(height * dpr);
  if (canvas.width === pixelWidth && canvas.height === pixelHeight &&
      snowWidth === width && snowHeight === height) return;
  canvas.width = pixelWidth;
  canvas.height = pixelHeight;
  context?.setTransform(dpr, 0, 0, dpr, 0, 0);
  // Conserva los copos al ocultarse la barra del navegador o girar el teléfono.
  // Solo un cambio real de ancho redistribuye su posición horizontal.
  if (snowWidth && snowWidth !== width) {
    flakes.forEach(flake => { flake.x *= width / snowWidth; });
  }
  snowWidth = width;
  snowHeight = height;
  const count = width < 700 ? 40 : 85;
  if (flakes.length > count) flakes.length = count;
  while (flakes.length < count) {
    flakes.push({
      x: Math.random() * width, y: Math.random() * height,
      radius: 1 + Math.random() * 2.4, speed: 18 + Math.random() * 32, phase: Math.random() * 6.28,
    });
  }
}
function drawSnow(time) {
  if (!context || document.hidden) return;
  const delta = Math.min((time - previousTime) / 1000 || .016, .04);
  previousTime = time;
  context.clearRect(0, 0, snowWidth, snowHeight);
  flakes.forEach(flake => {
    flake.y += flake.speed * delta * (reducedMotion.matches ? .55 : 1);
    flake.x += Math.sin(time / 1800 + flake.phase) * delta * 12;
    if (flake.y > snowHeight + 5) { flake.y = -5; flake.x = Math.random() * snowWidth; }
    context.beginPath();
    context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    context.fillStyle = "rgba(255,248,225,.65)";
    context.fill();
  });
  snowFrame = requestAnimationFrame(drawSnow);
}
const motionButton = document.querySelector(".motion-toggle");
function syncMotion() {
  cancelAnimationFrame(snowFrame);
  document.documentElement.classList.toggle("motion-paused", motionPaused);
  motionButton.querySelector(".motion-label").textContent = motionPaused ? "Activar magia" : "Pausar magia";
  motionButton.setAttribute("aria-label", motionPaused ? "Activar animaciones de luces y cartas" : "Pausar animaciones de luces y cartas");
  motionButton.setAttribute("aria-pressed", String(motionPaused));
  previousTime = 0;
  if (!document.hidden) snowFrame = requestAnimationFrame(drawSnow);
}
motionButton.addEventListener("click", () => { motionPaused = !motionPaused; syncMotion(); });
reducedMotion.addEventListener("change", syncMotion);
document.addEventListener("visibilitychange", syncMotion);
window.addEventListener("resize", resizeSnow);
resizeSnow();
syncMotion();
