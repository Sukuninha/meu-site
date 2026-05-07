// MENSAGENS
const messages = [
  "Você é uma mamãe espetacular ✨",
  "Você é tudo que um filho(a) sempre quis ter 💖",
  "Você é um exemplo de mãe a ser seguida 🌸",
  "Obrigado por ser tão especial na minha vida e na vida dos seus filhos 💕",
  "Pode ter certeza que eles têm muito orgulho de você, meu amor 🌷"
];

function changeMessage(){

  const random =
  Math.floor(Math.random() * messages.length);

  document.getElementById("message").innerText =
  messages[random];
}

// CARTA
function openLetter(){

  document.getElementById("letter")
  .classList.toggle("show");
}

// MUSICA
const music = document.getElementById("bgMusic");

let playing = false;

function toggleMusic(){

  if(!playing){
    music.play();
    playing = true;
  }else{
    music.pause();
    playing = false;
  }
}

// CONTADOR
const startDate =
new Date("2025-09-10");

function updateCounter(){

  const now = new Date();

  const diff = now - startDate;

  const days =
  Math.floor(diff / (1000 * 60 * 60 * 24));

  const hours =
  Math.floor(diff / (1000 * 60 * 60)) % 24;

  const minutes =
  Math.floor(diff / (1000 * 60)) % 60;

  document.getElementById("relationshipTime")
  .innerHTML =
  `${days} dias, ${hours} horas e ${minutes} minutos juntos 💖`;
}

setInterval(updateCounter,1000);

updateCounter();

// PETALAS
function createPetal(){

  const petal =
  document.createElement("div");

  petal.classList.add("petal");

  petal.style.left =
  Math.random() * window.innerWidth + "px";

  petal.style.animationDuration =
  (5 + Math.random() * 5) + "s";

  petal.style.opacity =
  Math.random();

  document.body.appendChild(petal);

  setTimeout(()=>{
    petal.remove();
  },10000);
}

setInterval(createPetal,300);

// ESTRELAS
function createStars(){

  for(let i=0;i<80;i++){

    const star =
    document.createElement("div");

    star.classList.add("star");

    star.style.left =
    Math.random() * window.innerWidth + "px";

    star.style.top =
    Math.random() * window.innerHeight + "px";

    star.style.animationDelay =
    Math.random() * 2 + "s";

    document.body.appendChild(star);
  }
}

createStars();