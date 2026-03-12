const imagens = [
  "/images/patio_2.png",
  "/images/dress.jpeg",
  "/images/lineup.jpeg"
];

function atualizarContador() {
  const contador = document.getElementById("contador");
  if (!contador) {
    return;
  }

  const dataEvento = new Date("2026-03-28T22:00:00");
  const agora = new Date();
  const diferenca = dataEvento - agora;

  if (diferenca <= 0) {
    contador.textContent = "O evento ja comecou!";
    return;
  }

  const segundos = Math.floor(diferenca / 1000);
  const dias = Math.floor(segundos / (60 * 60 * 24));
  const horas = Math.floor((segundos % (60 * 60 * 24)) / (60 * 60));
  const minutos = Math.floor((segundos % (60 * 60)) / 60);
  const seg = segundos % 60;

  contador.textContent = `Faltam ${dias} dias, ${horas}h ${minutos}m ${seg}s`;
}

function iniciarSlideshow() {
  const slide = document.getElementById("slide");
  if (!slide) {
    return null;
  }

  let indice = 0;
  slide.src = imagens[indice];

  return setInterval(() => {
    indice = (indice + 1) % imagens.length;
    slide.src = imagens[indice];
  }, 3000);
}

function iniciarSlideshowQuandoPronto(tentativas = 0) {
  const intervalo = iniciarSlideshow();
  if (intervalo) {
    return intervalo;
  }

  if (tentativas >= 20) {
    return null;
  }

  return setTimeout(() => {
    const novoIntervalo = iniciarSlideshowQuandoPronto(tentativas + 1);
    if (novoIntervalo && window.__lapsusIntervals) {
      window.__lapsusIntervals.push(novoIntervalo);
    }
  }, 100);
}

export function initHomepageBehavior() {
  if (window.__lapsusIntervals && Array.isArray(window.__lapsusIntervals)) {
    window.__lapsusIntervals.forEach((id) => clearInterval(id));
  }

  const intervalos = [];

  atualizarContador();
  const contadorId = setInterval(atualizarContador, 1000);
  intervalos.push(contadorId);

  const slideshowId = iniciarSlideshowQuandoPronto();
  if (slideshowId) {
    intervalos.push(slideshowId);
  }

  window.__lapsusIntervals = intervalos;
}
