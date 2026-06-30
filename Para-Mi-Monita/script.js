// =======================================
// PARA MI MONITA ❤️
// =======================================

const loading = document.getElementById("loading");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const intro = document.getElementById("intro");
const main = document.getElementById("main");
const finalScreen = document.getElementById("final");

const openBtn = document.getElementById("open");
const forgiveBtn = document.getElementById("forgive");

const music = document.getElementById("music");

const typing = document.getElementById("typing");

const canvas = document.getElementById("space");
const ctx = canvas.getContext("2d");

// =======================================
// TAMAÑO DEL CANVAS
// =======================================

function resize(){

canvas.width = innerWidth;
canvas.height = innerHeight;

}

resize();

window.addEventListener("resize", resize);

// =======================================
// ESTRELLAS
// =======================================

const stars = [];

for(let i=0;i<700;i++){

stars.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height,

r:Math.random()*2,

speed:0.2+Math.random()*1

});

}

function animateStars(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="white";

stars.forEach(star=>{

ctx.beginPath();

ctx.arc(star.x,star.y,star.r,0,Math.PI*2);

ctx.fill();

star.y+=star.speed;

if(star.y>canvas.height){

star.y=0;
star.x=Math.random()*canvas.width;

}

});

requestAnimationFrame(animateStars);

}

animateStars();

// =======================================
// LOADING
// =======================================

let progress = 0;

const loader = setInterval(()=>{

progress++;

progressBar.style.width = progress + "%";

progressText.innerHTML = progress + "%";

if(progress>=100){

clearInterval(loader);

setTimeout(()=>{

loading.style.opacity="0";

loading.style.pointerEvents="none";

setTimeout(()=>{

loading.remove();

},1000);

},700);

}

},30);

// =======================================
// CARTA
// =======================================

const message = `

Mi monita hermosa... 🤍

Perdóname.

Sé que cometí errores.

No puedo cambiar lo que pasó...

pero sí puedo decirte cuánto significas para mí.

Gracias por cada sonrisa.

Gracias por cada momento.

Gracias por aparecer en mi vida.

Eres una persona increíble.

Mi reina.

Mi princesa.

Mi niña bonita.

Mi monita.

Mi lugar seguro.

Mi universo.

Y aunque hoy te escriba desde una pantalla...

Cada palabra sale desde mi corazón.

Te quiero muchísimo.

¿Me regalas otra oportunidad?

Con todo mi cariño...

❤️ Erik ❤️

`;

let letterIndex = 0;

function writeLetter(){

if(letterIndex < message.length){

typing.innerHTML += message.charAt(letterIndex);

letterIndex++;

setTimeout(writeLetter,35);

}

}

// =======================================
// ABRIR
// =======================================

openBtn.addEventListener("click",()=>{

intro.classList.add("hidden");

main.classList.remove("hidden");

music.play().catch(()=>{});

writeLetter();

startFloatingWords();

});// =======================================
// APODOS FLOTANDO
// =======================================

const nicknames = [

"🤍 Mi Monita",
"👑 Mi Reina",
"💖 Mi Amor",
"🌸 Mi Princesa",
"🌹 Mi Flor",
"🧸 Mi Osita",
"☀️ Mi Sol",
"🌙 Mi Lunita",
"💕 Mi Vida",
"✨ Mi Universo",
"🥹 Mi Persona Favorita",
"💍 Mi Futuro",
"💞 Mi Todo",
"💗 Mi Corazón",
"🫶 Mi Lugar Seguro",
"🌷 Mi Chiquita",
"💫 Mi Estrellita",
"🐵 Mi Monita Hermosa",
"🦋 Mi Mariposa",
"🤍 Mi Felicidad"

];

function createFloatingWord(){

const div=document.createElement("div");

div.className="word";

div.innerHTML=nicknames[Math.floor(Math.random()*nicknames.length)];

div.style.left=Math.random()*100+"vw";

div.style.fontSize=(18+Math.random()*14)+"px";

div.style.animationDuration=(7+Math.random()*6)+"s";

document.getElementById("floatingWords").appendChild(div);

setTimeout(()=>{

div.remove();

},13000);

}

function startFloatingWords(){

setInterval(createFloatingWord,450);

}

// =======================================
// CORAZONES FLOTANDO
// =======================================

function createHeart(){

const heart=document.createElement("div");

heart.innerHTML=Math.random()>0.5?"🤍":"💖";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="110vh";

heart.style.fontSize=(18+Math.random()*30)+"px";

heart.style.transition="all 9s linear";

heart.style.pointerEvents="none";

heart.style.zIndex="999";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform=`
translateY(-130vh)
rotate(${Math.random()*720}deg)
`;

heart.style.opacity="0";

},40);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createHeart,250);

// =======================================
// PARTÍCULAS DE LUZ
// =======================================

function sparkle(){

if(main.classList.contains("hidden")) return;

const s=document.createElement("div");

s.innerHTML="✦";

s.style.position="fixed";

s.style.left=(innerWidth/2-120+Math.random()*240)+"px";

s.style.top=(innerHeight/2-120+Math.random()*240)+"px";

s.style.color="white";

s.style.fontSize=(8+Math.random()*10)+"px";

s.style.pointerEvents="none";

s.style.transition="all 2s";

s.style.opacity="0";

document.body.appendChild(s);

requestAnimationFrame(()=>{

s.style.opacity="1";

s.style.transform=`
translate(
${(Math.random()-.5)*220}px,
${(Math.random()-.5)*220}px)
scale(${1+Math.random()})
`;

});

setTimeout(()=>{

s.style.opacity="0";

},1500);

setTimeout(()=>{

s.remove();

},2200);

}

setInterval(sparkle,120);

// =======================================
// ESTRELLAS FUGACES
// =======================================

function shootingStar(){

const star=document.createElement("div");

star.style.position="fixed";

star.style.width="4px";

star.style.height="180px";

star.style.background="linear-gradient(white,transparent)";

star.style.left=Math.random()*innerWidth+"px";

star.style.top="-220px";

star.style.transform="rotate(35deg)";

star.style.pointerEvents="none";

star.style.zIndex="999";

document.body.appendChild(star);

let x=parseFloat(star.style.left);

let y=-220;

const move=setInterval(()=>{

x+=20;

y+=18;

star.style.left=x+"px";

star.style.top=y+"px";

if(y>innerHeight+220){

clearInterval(move);

star.remove();

}

},16);

}

setInterval(shootingStar,4000);

// =======================================
// BOTÓN FINAL
// =======================================

forgiveBtn.addEventListener("click",()=>{

main.classList.add("hidden");

final.classList.remove("hidden");

for(let i=0;i<250;i++){

setTimeout(createHeart,i*15);

}

});// =======================================
// PARTÍCULAS ORBITANDO EL CORAZÓN
// =======================================

const heartParticles=document.getElementById("heartParticles");

const orbitParticles=[];

for(let i=0;i<80;i++){

const p=document.createElement("div");

p.className="orbit";

heartParticles.appendChild(p);

orbitParticles.push({

el:p,

angle:Math.random()*Math.PI*2,

radius:70+Math.random()*70,

speed:.005+Math.random()*.02

});

}

function animateOrbit(){

orbitParticles.forEach(p=>{

p.angle+=p.speed;

const x=Math.cos(p.angle)*p.radius;

const y=Math.sin(p.angle)*p.radius;

p.el.style.transform=`translate(${x}px,${y}px)`;

});

requestAnimationFrame(animateOrbit);

}

animateOrbit();