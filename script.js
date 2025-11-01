const noticias = [
  { texto: "Científicos confirman que el café puede mejorar la memoria a corto plazo.", verdadero: true },
  { texto: "Un grupo de hackers logró entrar en la mente de un robot militar en EE. UU.", verdadero: false },
  { texto: "La NASA anunció el hallazgo de agua en una luna de Júpiter.", verdadero: true },
  { texto: "Un influencer afirma haber vivido sin dormir durante un mes gracias a la meditación.", verdadero: false },
  { texto: "Estudio demuestra que leer noticias falsas constantemente afecta el juicio crítico.", verdadero: true },
  { texto: "Descubren una planta que convierte dióxido de carbono directamente en diamantes.", verdadero: false },
  { texto: "Expertos advierten que el 70% de las imágenes virales de celebridades son creadas con IA.", verdadero: true },
  { texto: "Facebook planea cobrar por enviar mensajes a tus amigos.", verdadero: false },
  { texto: "Google lanza una IA para detectar noticias falsas en tiempo real.", verdadero: true },
  { texto: "Arqueólogos descubren un iPhone en una tumba egipcia de 3000 años.", verdadero: false },
  { texto: "El 45% de los jóvenes no verifica la fuente antes de compartir una noticia.", verdadero: true },
  { texto: "TikTok ofrecerá certificados de verificación para usuarios que creen contenido educativo.", verdadero: true },
  { texto: "Una aplicación promete aumentar el IQ con solo mirar anuncios publicitarios.", verdadero: false },
  { texto: "Colombia lidera un proyecto latinoamericano contra la desinformación digital.", verdadero: true },
  { texto: "Una nueva ley obligará a todos los ciudadanos a usar gafas con sensores de IA.", verdadero: false }
];

let aciertos = 0;
let mostrandoNoticia = false;

// 🕓 Mostrar noticias más rápido (entre 15 y 25 segundos)
function generarTiempoAleatorio() {
  return Math.floor(Math.random() * (25000 - 15000 + 1)) + 15000;
}

// 📰 Mostrar una noticia aleatoria
function mostrarNoticia() {
  if (mostrandoNoticia) return;
  mostrandoNoticia = true;

  const noticia = noticias[Math.floor(Math.random() * noticias.length)];
  const popup = document.createElement("div");
  popup.classList.add("noticia-popup");
  popup.innerHTML = `
    <div class="noticia-contenido">
      <h3>${noticia.texto}</h3>
      <div class="botones">
        <button class="btn-verdadero">Verdadero</button>
        <button class="btn-falso">Falso</button>
      </div>
    </div>
  `;
  document.body.appendChild(popup);

  popup.querySelector(".btn-verdadero").addEventListener("click", () => verificarRespuesta(true, noticia, popup));
  popup.querySelector(".btn-falso").addEventListener("click", () => verificarRespuesta(false, noticia, popup));
}

function verificarRespuesta(respuesta, noticia, popup) {
  popup.remove();
  mostrandoNoticia = false;

  const retro = document.createElement("div");
  retro.classList.add("retroalimentacion");

  let mensaje = "";
  let color = "";

  if (respuesta === noticia.verdadero) {
    aciertos++;
    color = "#4CAF50";
    mensaje = "✅ ¡Correcto! Has detectado la naturaleza de la noticia. Recuerda siempre verificar las fuentes antes de compartir.";
  } else {
    color = "#E53935";
    mensaje = "❌ Incorrecto. Este tipo de noticias puede parecer real, pero siempre revisa los errores, fuentes dudosas o imágenes falsas.";
  }

  retro.innerHTML = `
    <div class="retro-contenido" style="border-color:${color}">
      <p>${mensaje}</p>
      <button class="cerrar-retro">Continuar</button>
    </div>
  `;
  document.body.appendChild(retro);

  retro.querySelector(".cerrar-retro").addEventListener("click", () => {
    retro.remove();
  });

  if (aciertos > 0 && aciertos % 10 === 0) {
    mostrarPremio();
  }
}

function mostrarPremio() {
  const premio = document.createElement("div");
  premio.id = "ganador";
  premio.innerHTML = `
    <div class="premio-contenido">
      <h2>🎉 ¡Has ganado el iPhone 17 Pro Max!</h2>
      <img src="images/iphone-17-pro-max-colores-2.webp" alt="Premio">
      <p class="mensaje-premio">Haz clic en el iPhone para descubrir algo importante.</p>
      <button class="cerrar-premio">Cerrar anuncio</button>
    </div>
  `;
  document.body.appendChild(premio);
  lanzarConfeti();

  const imgPremio = premio.querySelector("img");
  imgPremio.addEventListener("click", () => {
    alert("📱 Recuerda: En internet no todo lo que brilla es oro. La desinformación puede manipular tus emociones. ¡Sé crítico!");
  });

  premio.querySelector(".cerrar-premio").addEventListener("click", () => {
    alert("👏 ¡Excelente trabajo! Has demostrado pensamiento crítico frente a la desinformación.");
    premio.remove();
  });
}

function lanzarConfeti() {
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.zIndex = "10";
  canvas.style.pointerEvents = "none";

  let particles = [];

  for (let i = 0; i < 250; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 2,
      d: Math.random() * 100 + 50,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`,
      tilt: Math.random() * 10 - 10
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    });
    update();
  }

  function update() {
    particles.forEach(p => {
      p.y += Math.cos(p.d) + 1 + p.r / 2;
      p.x += Math.sin(p.d);
      if (p.y > canvas.height) {
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
    });
  }

  const interval = setInterval(draw, 20);
  setTimeout(() => {
    clearInterval(interval);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 6000);
}

// ⏱ Iniciar ciclo de noticias automáticas
setTimeout(function cicloNoticias() {
  mostrarNoticia();
  setTimeout(cicloNoticias, generarTiempoAleatorio());
}, generarTiempoAleatorio());
