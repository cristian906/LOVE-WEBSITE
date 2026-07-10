// =========================
// MÚSICA
// =========================

const music = document.getElementById("music");

window.addEventListener("load", () => {

    music.volume = 0.3;

    const playPromise = music.play();

    if (playPromise !== undefined) {

        playPromise.catch(() => {

            console.log("El navegador bloqueó la reproducción automática.");

        });

    }

});

// =========================
// BOTÓN COMENZAR
// =========================

const startButton = document.getElementById("startButton");

startButton.addEventListener("click", () => {

    document.getElementById("cover").scrollIntoView({

        behavior: "smooth"

    });

});

// =========================
// CARTA
// =========================

const openLetter = document.getElementById("openLetter");

const letterContent = document.getElementById("letterContent");

openLetter.addEventListener("click", () => {

    if (letterContent.style.display === "block") {

        letterContent.style.display = "none";

        openLetter.textContent = "Abrir Carta";

    } else {

        letterContent.style.display = "block";

        openLetter.textContent = "Cerrar Carta";

        letterContent.scrollIntoView({

            behavior: "smooth"

        });

    }

});
// =========================
// CONTADOR
// =========================

const fechaInicio = new Date("2025-07-13T00:00:00");

const contador = document.getElementById("timeTogether");

function actualizarTiempo() {

    const ahora = new Date();

    let diferencia = ahora - fechaInicio;

    let segundos = Math.floor(diferencia / 1000);

    const años = Math.floor(segundos / (365 * 86400));

    segundos %= (365 * 86400);

    const dias = Math.floor(segundos / 86400);

    segundos %= 86400;

    const horas = Math.floor(segundos / 3600);

    segundos %= 3600;

    const minutos = Math.floor(segundos / 60);

    segundos %= 60;

    contador.innerHTML = `

        📅 ${dias} días<br>
        🕒 ${horas} horas<br>
        ⏰ ${minutos} minutos<br>
        ⌛ ${segundos} segundos

    `;

}

actualizarTiempo();

setInterval(actualizarTiempo,1000);

// =========================
// EFECTO EN GALERÍA
// =========================

const fotos = document.querySelectorAll(".gallery img");

fotos.forEach((foto)=>{

    foto.addEventListener("click",()=>{

        if(foto.classList.contains("zoom")){

            foto.classList.remove("zoom");

        }else{

            document.querySelectorAll(".gallery img").forEach(img=>{

                img.classList.remove("zoom");

            });

            foto.classList.add("zoom");

        }

    });

});

// =========================
// ROSA
// =========================

const rosa = document.querySelector(".rose");

rosa.addEventListener("mouseenter",()=>{

    rosa.style.transform="scale(1.1) rotate(5deg)";

});

rosa.addEventListener("mouseleave",()=>{

    rosa.style.transform="scale(1) rotate(0deg)";

});

rosa.addEventListener("click",()=>{

    rosa.animate([

        {

            transform:"scale(1)"

        },

        {

            transform:"scale(1.15)"

        },

        {

            transform:"scale(1)"

        }

    ],{

        duration:800

    });

});

// =========================
// EFECTO PARALLAX
// =========================

document.addEventListener("mousemove",(e)=>{

    const x = (window.innerWidth/2 - e.clientX)/40;

    const y = (window.innerHeight/2 - e.clientY)/40;

    document.querySelector(".background").style.transform = `translate(${x}px,${y}px)`;

});

// =========================
// EFECTO ESCRITURA
// =========================

const titulo = document.querySelector(".welcome__title");

const texto = titulo.textContent;

titulo.textContent = "";

let i = 0;

function escribir(){

    if(i < texto.length){

        titulo.textContent += texto.charAt(i);

        i++;

        setTimeout(escribir,90);

    }

}

escribir();

// =========================
// MENSAJE FINAL
// =========================

window.addEventListener("scroll",()=>{

    const scroll = window.scrollY;

    const altura = document.body.offsetHeight - window.innerHeight;

    if(scroll >= altura - 50){

        console.log("Gracias por llegar hasta el final ❤️");

    }

});