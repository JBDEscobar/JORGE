// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
  const lyricsData = [
  { text: "Prende otro billy, bebé", time: 8 },
  { text: "Prende otro billy, bebé, que ya mi muerte se apaga", time: 16 },
  { text: "Vamos para el cuarto polvo, esto es una saga", time: 21 },
  { text: "Dice que le gusta hacerlo con mis temas de trap", time: 26 },
  { text: "Y si te preguntan por qué pa'l sexo yo soy tu fapiles", time: 29 },
  { text: "Que yo me sé tus poses favoritas", time: 34 },
  { text: "Que te hablo malo y que eso te excita", time: 38 },
  { text: "Que te hago todo lo que necesitas pa' hacerte venir", time: 42 },
  { text: "Que yo me sé tus poses favoritas", time: 50 },
  { text: "Que te hablo malo y que eso te excita", time: 55 },
  { text: "Que te hago todo lo que necesitas pa' hacerte venir", time: 59 },
  { text: "Dile que soy el baby", time: 65 },
  { text: "Tu novio viste de Old Navy", time: 67 },
  { text: "Yo si tengo flow, él no tiene flow", time: 69 },
  { text: "Yo ti te martillo y te doy de embo", time: 71 },
  { text: "Por la noche cuando él se va", time: 73 },
  { text: "Tú me llamas con la necesidad", time: 75 },
  { text: "Porque te gusta como te doy", time: 77 },
  { text: "Tranquila ma' que por ahí voy ya", time: 79 },
  { text: "Quiero hacerte cositas que nunca te han hecho", time: 83 },
  { text: "Esta noche conmigo tú tocas el techo", time: 87 },
  { text: "Cuando te pelean y estás en despecho", time: 91 },
  { text: "Me llamas y yo adentro te la echo", time: 95 },
  { text: "Dime si tú quieres que yo te ubique en mi cama", time: 98 },
  { text: "Deja el drama, ven y mamá", time: 102 },
  { text: "Voy a darte uno hasta por la mañana", time: 104 },
  { text: "Y que comience la acción", time: 106 },
  { text: "Dame tu ubicación", time: 109 },
  { text: "Y tú sabe' que yo le digo y cuando llego", time: 110 },
  { text: "Este bicho causa emoción", time: 113 },
  { text: "Le pongo el pozo como a Poseidón", time: 114 },
  { text: "Le abro las piernas en el balcón", time: 116 },
  { text: "Abro el teclado, me atulo y me te gabro", time: 118 },
  { text: "Me gusta como con la boca me pone el condón", time: 120 },
  { text: "Y te quédame con mamá", time: 122 },
  { text: "Cuando no me pone nada", time: 125 },
  { text: "Después tú y yo avance y corre", time: 126 },
  { text: "Ven y súbete en la torre", time: 129 },
  { text: "Dile que yo me sé tus poses favoritas", time: 131 },
  { text: "Que te hablo malo y que eso te excita", time: 136 },
  { text: "Que te hago todo lo que necesitas", time: 140 },
  { text: "Pa' hacerte venir", time: 144 },
  { text: "Dile que yo me sé tus poses favoritas", time: 147 },
  { text: "Que te hablo malo y que eso te excita", time: 152 },
  { text: "Que te hago todo lo que necesitas", time: 156 },
  { text: "Pa' hacerte venir", time: 160 },
  { text: "Coloco tus poses", time: 162 },
  { text: "Hago susurrar todas tus poses por mi cuello", time: 164 },
  { text: "Se ilumina el camino cuando estrello", time: 167 },
  { text: "Tu cuerpo junto al mío", time: 171 },
  { text: "Haciendo las redes del tiempo", time: 173 },
  { text: "Este es el mejor momento", time: 176 },
  { text: "Pose abajo, arriba", time: 179 },
  { text: "Pose en cuatro encima o de lado", time: 181 },
  { text: "Caliente, caliente", time: 183 },
  { text: "Dime qué tú sientes", time: 184 },
  { text: "Si te doy de frente se siente apretado", time: 185 },
  { text: "Tu culo pégalo cerca", time: 187 },
  { text: "Pa' retumbarte completa", time: 190 },
  { text: "Baja y sube en cámara lenta", time: 193 },
  { text: "Vamos a hacerlo dentro del carro y piche el hotel", time: 195 },
  { text: "Que tengo ganas, bebé, y no hay tiempo para perder", time: 200 },
  { text: "Cristales tinteados, nadie nos va a ver", time: 203 },
  { text: "Estamos bellacos y queremos meter", time: 205 },
  { text: "Tú y yo solitos darle pa' carcel", time: 207 },
  { text: "Que te voy a hacer lo que no te hace él", time: 209 },
  { text: "Tus cristales del carro se empañan", time: 213 },
  { text: "Tus caritas de angel me engañan", time: 215 },
  { text: "Yo soy sano pero tú me dañas", time: 218 },
  { text: "Prende un clip y se puso a los días", time: 221 },
  { text: "Metió un blow y yo me entré a conducir", time: 223 },
  { text: "Se trepó y me seducía", time: 225 },
  { text: "Y dile que yo me sé tus poses favoritas", time: 228 },
  { text: "Que te hablo malo y que eso te excita", time: 233 },
  { text: "Que te hago todo lo que necesitas", time: 238 },
  { text: "Pa' hacerte venir", time: 242 },
  { text: "Y dile que yo me sé tus poses favoritas", time: 244 },
  { text: "Que te hablo malo y que eso te excita", time: 250 },
  { text: "Que te hago todo lo que necesitas", time: 254 },
  { text: "Pa' hacerte venir", time: 258 }
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);