function mostrarPantalla() {
  document.getElementById("pantalla1").classList.add("oculto");
  document.getElementById("pantalla2").classList.remove("oculto");
}

// Corazones flotando
const heartsContainer = document.querySelector(".hearts");

function crearCorazon() {
  const heart = document.createElement("span");
  heart.innerHTML = "💗";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (4 + Math.random() * 3) + "s";
  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

setInterval(crearCorazon, 400);