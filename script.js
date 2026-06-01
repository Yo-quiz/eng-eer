const yoKaiList = [
{ name: "Ejemtos", img: "ejemtos.png" },
{ name: "Erizlor", img: "erizlor.png" },
{ name: "Cartepollo", img: "cartepollo.png" },
{ name: "Rafaz", img: "rafaz.png" },
{ name: "Ayay", img: "ayay.png" },
{ name: "Horterraro", img: "horterraro.png" },
{ name: "Alarción", img: "alarcion.png" },
{ name: "Cantonio", img: "cantonio.png" },
{ name: "Multiniche", img: "multiniche.png" },
{ name: "Ser Bero", img: "ser_bero.png" },
{ name: "Goto", img: "goto.png" },
{ name: "Sirimiri", img: "sirimiri.png" },
{ name: "Copo", img: "copo.png" },
{ name: "Ventisquero", img: "ventisquero.png" },
{ name: "Coagulón", img: "coagulon.png" },
{ name: "Reboca", img: "reboca.png" },
{ name: "Pilicajosa", img: "pilicajosa.png" },
{ name: "Negatalia", img: "negatalia.png" },
{ name: "Cuesco", img: "cuesco.png" },
{ name: "Péditum", img: "peditum.png" },
{ name: "Graciosno", img: "graciosno.png" },
{ name: "Hilarión", img: "hilarion.png" },
{ name: "Arruñona", img: "arruñona.png" },
{ name: "Belladona", img: "belladona.png" },
{ name: "Eterna", img: "eterna.png" },
{ name: "Insomna", img: "insomna.png" },
{ name: "Morfea", img: "morfea.png" },
{ name: "Dandiniche", img: "dandiniche.png" },
    { name: "Mirlobirlo", img: "Mirlobirlo.png" },
    { name: "Estréquito", img: "Estrequito.png" },
    { name: "Vrumbo", img: "Vrumbo.png" },
    { name: "Peluco", img: "Peluco.png" },
    { name: "Foliculio", img: "Foliculio.png" },
    { name: "No-no", img: "No-No.png" },
    { name: "Batallitos", img: "Batallitos.png" },
    { name: "Eskakeo", img: "Eskakeo.png" },
    { name: "Lena", img: "Lena.png" },
    { name: "Malena", img: "Malena.png" },
    { name: "Termascino", img: "Termascino_A.png" },
    { name: "Aracnio", img: "Aracnio.png" },
    { name: "Aracne", img: "Aracne.png" },
    { name: "Robocantonio", img: "Robocantonio.png" },
    { name: "Darknyan", img: "Darknyan.png" },
    { name: "Aranecido", img: "Aranecido.png" },
    { name: "Desaranecido", img: "Desaranecido.png" },
  { "name": "Tristeresa", "img": "Tristeresa.png" },
  { "name": "Corbapacasa", "img": "Corbapacasa.png" },
  { "name": "Cartairada", "img": "Cartairada.png" },
  { "name": "Ambivalencio", "img": "Ambivalencio.png" },
  { "name": "Lapo", "img": "Lapo.png" },
  { "name": "Dabombo", "img": "Dabombo.png" },
  { "name": "Los Bomboledores", "img": "Los_Bomboledores.png" },
  { "name": "Amarilia", "img": "Amarilia.png" },
  { "name": "Sheriff Agonio", "img": "Sheriff_Agonio.png" },
  { "name": "Padefo", "img": "Padefo.png" },
  { "name": "Sololo", "img": "Sololo.png" },
  { "name": "Maracario", "img": "Maracario.png" },
  { "name": "Pandalón", "img": "Pandalon.png" },
  { "name": "Pelusón", "img": "Peluson.png" },
  { "name": "Amarguito", "img": "Amarguito.png" },
  { "name": "Náuseo", "img": "Nauseo.png" },
  { "name": "Condespótico", "img": "Condespotico.png" },
  { "name": "Flequipilante", "img": "Flequipilante.png" },
  { "name": "Origenio", "img": "Origenio.png" },
  { "name": "Horrogenio", "img": "Horrogenio.png" },
  { "name": "Fulgurilla", "img": "Fulgurilla.png" },
  { "name": "Originyan", "img": "originyan.png" },
  { "name": "Re-Q-Pera", "img": "Re-Q-Pera.png" },
  { "name": "Procrastinocho", "img": "Procrastinocho.png" },
  { "name": "Cofre Cafre", "img": "Cofre_Cafre.png" },
  { "name": "Cocó Masiel", "img": "Coco_Masiel.png" },
  { "name": "Komanubis", "img": "Komanubis.png" },
  { "name": "Lord Pedigrí", "img": "Lord_Pedigri.png" },
  { "name": "Frustrolillo", "img": "Frustrolillo.png" },
  { "name": "Adoleszombi", "img": "adoleszombi.gif" },
    { name: "Adoleszombi G", aliases: ["Adoleszombi G", "Zom B Chopper G"], img: "Adoleszombi_G.png" },
    { name: "Narciso II", aliases: ["Narciso II", "Narcis II"], img: "Narciso_II.png" },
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
    title.textContent = `¡Enhorabuena! Has adivinado todos los Yo-kai en ${tiempoTotal}`;
    title.style.marginTop = "40px";
    title.style.marginBottom = "30px";
    title.style.fontSize = "22px";

    // Texto Twitter
    const followText = document.createElement("p");
    followText.innerHTML = `
        Si te ha gustado, ¿por qué no seguirme en twitter?: 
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
