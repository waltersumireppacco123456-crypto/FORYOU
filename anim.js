const audio = document.querySelector("audio");
const lyrics = document.querySelector("#lyrics");

const lyricsData = [
  { text: "Desde el cielo, todo es más bonito", time: 14.0},
  { text: "Déjame llevarte a las estrellas otra vez", time: 20.5 },
  { text: "Como la noche de ayer", time: 28.0 },

  { text: "Vámonos a Marte<br>donde nadie vaya a buscarte", time: 34.0 },
  { text: "Ni a ti, ni a mí", time: 41.0 },
  { text: "Donde todo es más callado<br>y solitario pa' los dos", time: 44.0 },
  { text: "Donde no hay nadie más,<br>que tú y yo", time: 51.0 },
  { text: "Dejemos la Tierra llena<br>de gente tan mierda", time: 61.0 },
  { text: "Que nos quiere aplastar", time: 67.0 },

  { text: "Vámonos de viaje<br>a las estrellas y a Marte", time: 71.0 },
  { text: "A olvidar nuestros problemas<br>tan punzantes", time: 77.0 },
  { text: "Contemplemos las constelaciones", time: 83.0 },
  { text: "Y todas nuestras visiones<br>que nos quitan el vacío", time: 87.0 },
  { text: "Que sentimos en la Tierra", time: 95.0 },

  { text: "Toma mi mano<br>y vámonos de aquí", time: 103.0 },
  { text: "Ponte tu suéter gris<br>y comencemos a huir", time: 111.0 },

  { text: "Vámonos a Marte<br>donde nadie vaya a buscarte", time: 147.0 },
  { text: "Ni a ti, ni a mí", time: 154.0 },
  { text: "Donde todo es más callado<br>y solitario pa' los dos", time: 156.0 },
  { text: "Donde no hay nadie más,<br>que tú y yo", time: 163.0 },
  { text: ":)", time: 175.0 }
]

let currentLineIndex = -1;

function updateLyrics() {
  if (!audio || !lyrics) return;

  const currentTime = audio.currentTime;
  let newIndex = -1;

  for (let i = 0; i < lyricsData.length; i++) {
    const start = lyricsData[i].time;
    const end = i < lyricsData.length - 1 ? lyricsData[i + 1].time : audio.duration;

    if (currentTime >= start && currentTime < end) {
      newIndex = i;
      break;
    }
  }

  if (newIndex !== currentLineIndex) {
    currentLineIndex = newIndex;
    lyrics.style.opacity = 0;

    setTimeout(() => {
      if (currentLineIndex >= 0) {
        lyrics.innerHTML = lyricsData[currentLineIndex].text;
        lyrics.style.opacity = 1;
      } else {
        lyrics.innerHTML = "";
      }
    }, 120);
  }
}

audio.addEventListener("timeupdate", updateLyrics);

function ocultarTitulo() {
  const titulo = document.querySelector(".titulo");
  if (!titulo) return;

  titulo.style.animation = "fadeOut 3s ease-in-out forwards";
  setTimeout(() => {
    titulo.style.display = "none";
  }, 3000);
}

setTimeout(ocultarTitulo, 10000);