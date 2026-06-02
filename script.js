const yoKaiList = [
{ name: "Coughkoff", img: "ejemtos.png" },
{ name: "Hurchin", img: "erizlor.png" },
{ name: "Peckpocket", img: "cartepollo.png" },
{ name: "Rockabelly", img: "rafaz.png" },
{ name: "Buhu", img: "ayay.png" },
{ name: "Flumpy", img: "horterraro.png" },
{ name: "Skreek", img: "alarcion.png" },
{ name: "Manjimutt", img: "cantonio.png" },
{ name: "Multimutt", img: "multiniche.png" },
{ name: "Sir Berus", img: "ser_bero.png" },
{ name: "Droplette", img: "goto.png" },
{ name: "Drizzle", img: "sirimiri.png" },
{ name: "Slush", img: "copo.png" },
{ name: "Alhail", img: "ventisquero.png" },
{ name: "Gush", img: "coagulon.png" },
{ name: "Chatalie", img: "reboca.png" },
{ name: "Nagatha", img: "pilicajosa.png" },
{ name: "Dismarelda", img: "negatalia.png" },
{ name: "Cheeksqueek", img: "cuesco.png" },
{ name: "Cuttincheez", img: "peditum.png" },
{ name: "Compunzer", img: "graciosno.png" },
{ name: "Lamedian", img: "hilarion.png" },
{ name: "Grumples", img: "arruñona.png" },
{ name: "Everfore", img: "belladona.png" },
{ name: "Eterna", img: "eterna.png" },
{ name: "Insomni", img: "insomna.png" },
{ name: "Sandi", img: "morfea.png" },
{ name: "Dandoodle", img: "dandiniche.png" },
    { name: "Robbinyu", img: "Mirlobirlo.png" },
    { name: "Squeeky", img: "Estrequito.png" },
    { name: "Rawry", img: "Vrumbo.png" },
    { name: "Furgus", img: "Peluco.png" },
    { name: "Furdinand", img: "Foliculio.png" },
    { name: "Nosirs", img: "No-No.png" },
    { name: "Papa Windbag", img: "Batallitos.png" },
    { name: "Ben Tover", img: "Eskakeo.png" },
    { name: "Toiletta", img: "Lena.png" },
    { name: "Foiletta", img: "Malena.png" },
    { name: "Sproink", img: "Termascino_A.png" },
    { name: "Arachnus", img: "Aracnio.png" },
    { name: "Arachnia", img: "Aracne.png" },
    { name: "Robomutt", img: "Robocantonio.png" },
    { name: "Darknyan", img: "Darknyan.png" },
    { name: "Danke Sand", img: "Aranecido.png" },
    { name: "No Sandkyu", img: "Desaranecido.png" },
  { "name": "Drenchetta", "img": "Tristeresa.png" },
  { "name": "Tie-red", "img": "Corbapacasa.png" },
  { "name": "Love-Torn", "img": "Cartairada.png" },
  { "name": "Shakey", "img": "Ambivalencio.png" },
  { "name": "Quagmira", "img": "Lapo.png" },
  { "name": "Pergushin", "img": "Dabombo.png" },
  { "name": "Percrushionists", "img": "Los_Bomboledores.png" },
  { "name": "Grubbles", "img": "Amarilia.png" },
  { "name": "Nervous Rex", "img": "Sheriff_Agonio.png" },
  { "name": "Rinsin Repete", "img": "Padefo.png" },
  { "name": "Soloman", "img": "Sololo.png" },
  { "name": "Rhumbastiltskin", "img": "Maracario.png" },
  { "name": "Slax", "img": "Pandalon.png" },
  { "name": "Shedwin", "img": "Peluson.png" },
  { "name": "Glumdango", "img": "Amarguito.png" },
  { "name": "Spewart", "img": "Nauseo.png" },
  { "name": "Decidevible", "img": "Condespotico.png" },
  { "name": "Hairum Scarum", "img": "Flequipilante.png" },
  { "name": "Oridjinn", "img": "Origenio.png" },
  { "name": "Horridjinn", "img": "Horrogenio.png" },
  { "name": "Little Charmer", "img": "Fulgurilla.png" },
  { "name": "Originyan", "img": "originyan.png" },
  { "name": "Re-Q-Perate", "img": "Re-Q-Pera.png" },
  { "name": "Procrastinocchio", "img": "Procrastinocho.png" },
  { "name": "Treasure Pest", "img": "Cofre_Cafre.png" },
  { "name": "Jeanne Ne-Sais-Quoi", "img": "Coco_Masiel.png" },
  { "name": "Komanubis", "img": "Komanubis.png" },
  { "name": "Gentlemutt", "img": "Lord_Pedigri.png" },
  { "name": "Wack o' Lantern", "img": "Frustrolillo.png" },
  { "name": "Zomboy", "img": "adoleszombi.gif" },
    { name: "Zomboy G", aliases: ["Zomboy G", "Zom B Chopper G"], img: "Adoleszombi_G.png" },
    { name: "Narcis II", img: "Narciso_II.png" },
    { name: "Encore Dead", img: "Encore_Dead.png" },
    { name: "Gustaf", img: "Gustaf.png" },
];

let score = 0; 
let gameEnded = false; // Evita cambios una vez terminado el juego
const unlockedYoKai = new Set(); // Registro de Yo-kai desbloqueados por índice

// Normalizar la entrada del usuario (sin tildes y en minúsculas)
function normalizeString(str) {
    return str.normalize("NFD").replace(/[̀-\u036f]/g, "").toLowerCase();
}

// Crear el objeto de audio una sola vez
let getSound = new Audio("get.mp3");

// Reproducir sonido cuando se desbloquea un Yo-kai (sin solapamiento)
function playGetSound() {
    if (!getSound.paused) {
        getSound.pause(); // Detener el sonido actual si ya está reproduciéndose
        getSound.currentTime = 0; // Reiniciar el sonido al principio
    }
    getSound.play(); // Reproducir el sonido
}

// Actualizar la puntuación en formato (adivinados / totales)
function updateScoreDisplay() {
    const scoreDisplay = document.getElementById("score");
    scoreDisplay.textContent = `${score}/${yoKaiList.length}`;
}

// Verificar la respuesta del usuario
function checkAnswer() {
    if (gameEnded) return; // Si el juego ha terminado, no hacer nada

    const userAnswer = normalizeString(document.getElementById("answer-input").value.trim());

    let correctGuess = false; // Bandera para reproducir el sonido solo si hay aciertos

    yoKaiList.forEach((yoKai, index) => {
        // Normaliza todos los nombres asociados al Yo-kai
        const normalizedNames = [yoKai.name, ...(yoKai.aliases || [])].map(name => normalizeString(name));

        // Si la respuesta coincide con alguno de los nombres y no ha sido desbloqueado
        if (normalizedNames.includes(userAnswer) && !unlockedYoKai.has(index)) {
            const yoKaiImg = document.getElementById(`yo-kai${index + 1}`);
            if (yoKaiImg && yoKaiImg.src.includes("no-kai.png")) {
                yoKaiImg.src = yoKai.img; // Actualiza la imagen

                // Añadir clase para animación
                yoKaiImg.classList.add("yokai-unlocked");
                yoKaiImg.addEventListener("animationend", () => {
                    yoKaiImg.classList.remove("yokai-unlocked"); // Quitar clase tras animación
                });

                unlockedYoKai.add(index); // Marcar el Yo-kai como desbloqueado
                score++;
                correctGuess = true; // Se encontró un acierto
            }
        }
    });

    if (correctGuess) {
        playGetSound(); // Reproducir sonido solo si hubo un acierto
        updateScoreDisplay(); // Actualizar puntuación
        document.getElementById("answer-input").value = ""; // Borra la respuesta después de un acierto
    }

    checkGameEnd(); // Verifica si el juego ha terminado
}

// Verificar si el juego ha terminado (cuando se han adivinado todos los Yo-kai)
function checkGameEnd() {
    if (score === yoKaiList.length) {
        gameEnded = true;
        stopTimer(); // Detener el temporizador
        showCongratsImage(); // Mostrar imagen de "¡Felicidades!"
    }
}

function showCongratsImage() {

    // Detener temporizador
    stopTimer();

    // Obtener tiempo final mostrado
    const tiempoTotal = document.getElementById("time").textContent;

    // Sonido de victoria
    const victorySound = new Audio("congrats.mp3");
    victorySound.volume = 0.8;
    victorySound.play().catch(() => {});

    // Panel lateral
    const finalPanel = document.createElement("div");
    finalPanel.style.position = "fixed";
    finalPanel.style.top = "0";
    finalPanel.style.right = "-350px";
    finalPanel.style.width = "320px";
    finalPanel.style.height = "100%";
    finalPanel.style.backgroundColor = "#2c1247";
    finalPanel.style.color = "white";
    finalPanel.style.padding = "20px";
    finalPanel.style.boxSizing = "border-box";
    finalPanel.style.zIndex = "1000";
    finalPanel.style.fontFamily = "Arial, sans-serif";
    finalPanel.style.display = "flex";
    finalPanel.style.flexDirection = "column";
    finalPanel.style.transition = "right 0.6s ease";

    // Botón cerrar
    const closeBtn = document.createElement("div");
    closeBtn.textContent = "✖";
    closeBtn.style.position = "absolute";
    closeBtn.style.top = "15px";
    closeBtn.style.right = "15px";
    closeBtn.style.cursor = "pointer";
    closeBtn.style.fontSize = "18px";

    closeBtn.addEventListener("click", () => {
        finalPanel.style.right = "-350px";
        setTimeout(() => finalPanel.remove(), 600);
    });

    // Título
    const title = document.createElement("h2");
    title.textContent = `Congrats! You've guessed all the Yo-kai in ${tiempoTotal}`;
    title.style.marginTop = "40px";
    title.style.marginBottom = "30px";
    title.style.fontSize = "22px";

    // Texto Twitter
    const followText = document.createElement("p");
    followText.innerHTML = `
        If you liked it, why not follow me on twitter?: 
        <a href="https://x.com/salty_baconV2" target="_blank" style="color:#4fc3ff; text-decoration:none;">
        @Salty_BaconV2
        </a>
    `;
    followText.style.fontSize = "16px";
    followText.style.marginTop = "auto";

    // Montaje
    finalPanel.appendChild(closeBtn);
    finalPanel.appendChild(title);
    finalPanel.appendChild(followText);
    document.body.appendChild(finalPanel);

    // Animación de entrada
    setTimeout(() => {
        finalPanel.style.right = "0";
    }, 50);
}

// Temporizador
let startTime;
let timerInterval;

function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    const currentTime = Date.now();
    const elapsedTime = currentTime - startTime;

    const hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    const minutes = Math.floor((elapsedTime % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((elapsedTime % (1000 * 60)) / 1000);

    const formattedTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    document.getElementById("time").textContent = formattedTime;
}

function stopTimer() {
    clearInterval(timerInterval);
}

// Manejador de evento: validación automática con "input"
document.getElementById("answer-input").addEventListener("input", checkAnswer);

// Inicializar el marcador y temporizador al cargar la página
updateScoreDisplay(); // Inicializa la puntuación en 0/total
startTimer();

window.addEventListener("beforeunload", (event) => {
    if (score > 0) { // Mostrar advertencia solo si hay progreso
        event.preventDefault();
        event.returnValue = "¿Estás seguro de que quieres salir? Se perderá todo el progreso.";
    }
});
