// Generar "Te amo" flotantes
for (let i = 0; i < 50; i++) {
  const teAmo = document.createElement("div");
  teAmo.classList.add("te-amo");
  teAmo.innerText = "💖 Te amo 💖";
  teAmo.style.left = Math.random() * 100 + "vw";
  teAmo.style.animationDuration = (Math.random() * 5 + 5) + "s";
  document.body.appendChild(teAmo);
}

// Generar corazones cayendo más rápido
for (let i = 0; i < 100; i++) {
  const corazon = document.createElement("div");
  corazon.classList.add("corazon");
  corazon.innerText = "❤️";
  corazon.style.left = Math.random() * 100 + "vw";
  corazon.style.animationDuration = (Math.random() * 2 + 2) + "s"; // 2 a 4 segundos
  corazon.style.fontSize = (Math.random() * 20 + 20) + "px";
  document.body.appendChild(corazon);
}