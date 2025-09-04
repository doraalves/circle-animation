document.getElementById("start").addEventListener("click", () => {
  const background = document.querySelector(".background");

  for (let i = 0; i < 10; i++) {
    const c = document.createElement("div");
    c.classList.add("circle");

    // posição horizontal
    c.style.left = Math.random() * 95 + "%";

    // cor
    const colors = ["#ff4b5c","#ffb347","#6a5acd","#32cd32","#00ced1","#ff69b4"];
    c.style.background = colors[Math.floor(Math.random() * colors.length)];

    // tamanho
    const size = Math.random() * 30 + 20;
    c.style.width = size + "px";
    c.style.height = size + "px";

    // duração
    const duration = Math.random() * 3 + 2;
    c.style.animation = `fall ${duration}s linear forwards`;

    background.appendChild(c);

    c.addEventListener("animationend", () => c.remove());
  }
});
