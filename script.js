const heart = document.getElementById("heart");
const title = document.getElementById("title");

const mensajes = [
    "Eres la mejor parte de mi día ❤️",
    "Gracias por existir 🥰",
    "Cada latido es por ti 💖",
    "Te quiero muchísimo 🌹",
    "Siempre contigo ❤️"
];

let i = 0;

heart.addEventListener("click", () => {
    title.textContent = mensajes[i];

    heart.style.transform = "scale(1.3)";

    setTimeout(() => {
        heart.style.transform = "scale(1)";
    }, 200);

    i++;
    if (i >= mensajes.length) {
        i = 0;
    }
});
