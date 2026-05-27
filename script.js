// ================================================================
//  Cruz Azul Portal | script.js
//  Lógica de la aplicación: navegación, modales, trivia,
//  memorama y juego "Adivina al Jugador"
// ================================================================

// ----------------------------------------------------------------
//  DATA: JUGADORES
// ----------------------------------------------------------------
const playerDetails = {
  "Kevin Mier": {
    name: "Kevin Mier", jersey: "23", pos: "Portero",
    icon: "fa-hand-back-fist", nationality: "Colombiano (Selección Nacional)",
    pj: "16", dynLabel: "Arco Cero", dynVal: "8 Partidos", val: "€6.50M",
    bio: "Guardameta de enorme envergadura, reflejos felinos y excelente juego de pies. Llegó de Atlético Nacional para consagrarse como la estrella del arco tras la marcha de Corona.",
  },
  "Andrés Gudiño": {
    name: "Andrés Gudiño", jersey: "1", pos: "Portero",
    icon: "fa-hand-back-fist", nationality: "Mexicano",
    pj: "4", dynLabel: "Arco Cero", dynVal: "2 Partidos", val: "€2.50M",
    bio: "Pilar de lealtad absoluta. Cuando la portería ha necesitado calma y solvencia en momentos de rotación o lesión, 'Gudi' ha respondido con valentía y atajadas valiosas.",
  },
  "Emmanuel Ochoa": {
    name: "Emmanuel Ochoa", jersey: "30", pos: "Portero",
    icon: "fa-hand-back-fist", nationality: "Mexicano-Estadounidense",
    pj: "1", dynLabel: "Arco Cero", dynVal: "0 Partidos", val: "€1.00M",
    bio: "Joven guardameta prospecto de gran proyección. Procedente de los San Jose Earthquakes de la MLS y convocado frecuente de la Selección Mexicana Sub-20.",
  },
  "Jorge Rodarte": {
    name: "Jorge Rodarte", jersey: "22", pos: "Defensa Lateral Derecho",
    icon: "fa-shield-halved", nationality: "Mexicano",
    pj: "11", dynLabel: "Asistencias", dynVal: "2", val: "€1.50M",
    bio: "Canterano revelación consolidado por Joel Huiqui. Destaca por su dinamismo para incorporarse al carril derecho ofensivo.",
  },
  "Willer Ditta": {
    name: "Willer Ditta", jersey: "4", pos: "Defensa Central",
    icon: "fa-shield-halved", nationality: "Colombiano",
    pj: "15", dynLabel: "Quites exitosos", dynVal: "28", val: "€5.50M",
    bio: "Un auténtico guerrero del aire y del choque físico. Aporta una potencia sin igual en las coberturas traseras.",
  },
  "Gonzalo Piovi": {
    name: "Gonzalo Piovi", jersey: "33", pos: "Defensa Central / LI",
    icon: "fa-shield-halved", nationality: "Argentino",
    pj: "14", dynLabel: "Goles de Penal", dynVal: "1", val: "€2.20M",
    bio: "Defensor zurdo de increíble técnica para trazos largos e incisivos. Se mantiene como titular para Huiqui.",
  },
  "Omar Campos": {
    name: "Omar Campos", jersey: "3", pos: "Defensa Lateral Izquierdo",
    icon: "fa-shield-halved", nationality: "Mexicano",
    pj: "15", dynLabel: "Recuperaciones", dynVal: "21", val: "€4.50M",
    bio: "Su rapidez y capacidad asociativa con Rotondi han creado una sociedad letal por el costado izquierdo.",
  },
  "Jesús Orozco Chiquete": {
    name: "Jesús Orozco Chiquete", jersey: "5", pos: "Defensa Central",
    icon: "fa-shield-halved", nationality: "Mexicano",
    pj: "6", dynLabel: "Quites", dynVal: "11", val: "€6.00M",
    bio: "Una de las joyas del balompié mexicano. Ofrece solidez excelente como central izquierdo o lateral.",
  },
  "Amaury García": {
    name: "Amaury García", jersey: "17", pos: "Mediocampista Contención",
    icon: "fa-circle-nodes", nationality: "Mexicano",
    pj: "12", dynLabel: "Robos", dynVal: "19", val: "€700K",
    bio: "Un todo terreno en la contención táctica. Aporta equilibrio y coberturas inteligentes.",
  },
  "Carlos Rodríguez": {
    name: "Carlos Rodríguez", jersey: "19", pos: "Mediocampista Mixto",
    icon: "fa-circle-nodes", nationality: "Mexicano (Selección Nacional)",
    pj: "15", dynLabel: "Pases Clave", dynVal: "24", val: "€5.50M",
    bio: "El cerebro conductor de la Máquina. Conduce con sutileza y distribuye el juego de manera impecable.",
  },
  "José Paradela": {
    name: "José Paradela", jersey: "20", pos: "Mediocentro Ofensivo",
    icon: "fa-circle-nodes", nationality: "Argentino",
    pj: "14", dynLabel: "Asistencias", dynVal: "5", val: "€9.00M",
    bio: "Fichaje estelar de 10 millones de euros. Creatividad total y un disparo de media distancia temible.",
  },
  "Agustín Palavecino": {
    name: "Agustín Palavecino", jersey: "8", pos: "Mediocampista / Volante Derecho",
    icon: "fa-circle-nodes", nationality: "Argentino",
    pj: "13", dynLabel: "Goles", dynVal: "2", val: "€4.50M",
    bio: "Llegó como refuerzo en el mercado de invierno de 2026. Gran sacrificio defensivo y llegada sorpresiva al área.",
  },
  "Carlos Rodolfo Rotondi": {
    name: "Carlos Rodolfo Rotondi", jersey: "29", pos: "Volante / Extremo Izquierdo",
    icon: "fa-bullseye", nationality: "Argentino",
    pj: "16", dynLabel: "Goles", dynVal: "4", val: "€3.00M",
    bio: "El corazón de la banda izquierda. Su entrega enamora incondicionalmente a la afición celeste.",
  },
  "Christian Ebere": {
    name: "Christian Ebere", jersey: "11", pos: "Delantero Centro",
    icon: "fa-bullseye", nationality: "Nigeriano",
    pj: "10", dynLabel: "Goles Liguilla", dynVal: "3", val: "€900K",
    bio: "La sorpresa total de la Liguilla Clausura 2026. Anotó goles determinantes rumbo a la Final.",
  },
  "Jeremy Márquez": {
    name: "Jeremy Márquez", jersey: "16", pos: "Mediocentro",
    icon: "fa-circle-nodes", nationality: "Mexicano",
    pj: "10", dynLabel: "Asistencias", dynVal: "1", val: "€5.50M",
    bio: "Llegó del Atlas para darle frescura y competencia interna al mediocampo.",
  },
  "Andrés Montaño": {
    name: "Andrés Montaño", jersey: "10", pos: "Mediocentro Ofensivo",
    icon: "fa-circle-nodes", nationality: "Mexicano",
    pj: "8", dynLabel: "Disparos", dynVal: "12", val: "€1.50M",
    bio: "Zurdo de exquisita pegada de media distancia y cambio de ritmo desequilibrante.",
  },
  "Luka Romero": {
    name: "Luka Romero", jersey: "18", pos: "Extremo Derecho",
    icon: "fa-bullseye", nationality: "Argentino / Mexicano (Nacido en Durango)",
    pj: "9", dynLabel: "Goles", dynVal: "1", val: "€3.20M",
    bio: "Extremo desequilibrante con pasado en el Milan, Lazio y Almería. Regate endemoniado en el mano a mano.",
  },
  "Nicolás Ibáñez": {
    name: "Nicolás Ibáñez", jersey: "7", pos: "Delantero Centro",
    icon: "fa-bullseye", nationality: "Argentino",
    pj: "8", dynLabel: "Goles Clausura", dynVal: "2", val: "€2.20M",
    bio: "Romperredes de comprobada eficacia en Liga MX. Llegó de Tigres para aportar contundencia aérea.",
  },
  "Gabriel Fernández": {
    name: "Gabriel Fernández", jersey: "21", pos: "Delantero Centro",
    icon: "fa-bullseye", nationality: "Uruguayo",
    pj: "14", dynLabel: "Goles Totales 2026", dynVal: "15 Goles", val: "€1.80M",
    bio: "El 'Toro'. Máximo romperredes del equipo con 15 dianas en la temporada.",
  },
  "Mateo Levy": {
    name: "Mateo Levy", jersey: "214", pos: "Delantero Centro",
    icon: "fa-bullseye", nationality: "Mexicano Sub-20",
    pj: "5", dynLabel: "Goles", dynVal: "1", val: "€1.00M",
    bio: "Gran esperanza de la cantera celeste con olfato goleador nato.",
  },
  "Amaury Morales": {
    name: "Amaury Morales", jersey: "194", pos: "Extremo Izquierdo",
    icon: "fa-bullseye", nationality: "Mexicano Sub-20",
    pj: "4", dynLabel: "Regates exitosos", dynVal: "6", val: "€2.00M",
    bio: "Canterano rapidísimo de desborde elástico. Convocado de la Selección Sub-20 de México.",
  },
};

// ----------------------------------------------------------------
//  DATA: TRIVIA (20 preguntas)
// ----------------------------------------------------------------
const triviaQuestions = [
  { q: "¿En qué año se fundó el Club Deportivo Cruz Azul como equipo amateur?", options: ["1927","1950","1964","1971"], correct: 0, desc: "Fue fundado el 22 de mayo de 1927 en Jasso, Hidalgo." },
  { q: "¿Quién es el máximo goleador histórico del Cruz Azul?", options: ["Francisco Palencia","Santiago Giménez","Carlos Hermosillo","Tito Villa"], correct: 2, desc: "Carlos Hermosillo anotó 198 goles oficiales con la Máquina celeste." },
  { q: "¿Qué legendario arquero celeste fue apodado 'El Superman'?", options: ["Miguel Marín","Robert Dante Siboldi","Jesús Corona","Óscar Pérez"], correct: 0, desc: "Miguel 'El Gato' Marín fue bautizado así por el cronista Ángel Fernández." },
  { q: "¿Contra qué equipo ganó Cruz Azul la novena estrella en el Guard1anes 2021?", options: ["América","Santos Laguna","León","Chivas"], correct: 1, desc: "La novena liga se obtuvo ganando en el global 2-1 a Santos Laguna." },
  { q: "¿Quién fue el DT que guió a Cruz Azul al campeonato de Liga en Invierno 1997?", options: ["Enrique Meza","Víctor Manuel Vucetich","Luis Fernando Tena","Ignacio Trelles"], correct: 2, desc: "Luis Fernando Tena rompió la sequía ganándole la final a León." },
  { q: "¿Cuántas Copas CONCACAF ostenta el palmarés celeste?", options: ["3","5","6","8"], correct: 2, desc: "La Máquina posee 6 títulos continentales de CONCACAF." },
  { q: "¿En qué estado nació originalmente el Cruz Azul?", options: ["Ciudad de México","Hidalgo","Puebla","Jalisco"], correct: 1, desc: "Nació en Jasso, estado de Hidalgo, hogar de la planta cementera." },
  { q: "¿Cuál es una de las mascotas tradicionales del Cruz Azul?", options: ["Costalito","Cementito","Azulejo","El Constructor"], correct: 0, desc: "Costalito (un costal de cemento) es mascota histórica junto con el conejo." },
  { q: "¿De qué nacionalidad es el estratega Martín Anselmi?", options: ["Español","Mexicano","Uruguayo","Argentino"], correct: 3, desc: "Martín Anselmi nació en Argentina y estructuró una época de gran fútbol." },
  { q: "¿Qué nacionalidad tenía el DT apodado 'Vicente' que ganó la Concacaf?", options: ["Uruguayo","Argentino","Mexicano","Colombiano"], correct: 0, desc: "Vicente Sánchez, de origen uruguayo, logró la Concachampions." },
  { q: "¿Quién asumió de forma interina y llegó a la Final del Clausura 2026?", options: ["Chaco Giménez","Joel Huiqui","Joaquín Moreno","Óscar Pérez"], correct: 1, desc: "¡Joel 'Huiquidios' Huiqui! Asumió tras el abandono de Larcamón." },
  { q: "¿Qué técnico abandonó al club antes de la Liguilla del Clausura 2026?", options: ["Ricardo La Volpe","Nicolás Larcamón","Pedro Caixinha","Antonio Mohamed"], correct: 1, desc: "Nicolás Larcamón se marchó justo antes de iniciar la liguilla." },
  { q: "¿Quién anotó el gol de oro con la cara ensangrentada en 1997?", options: ["Carlos Hermosillo","Francisco Palencia","Benjamín Galindo","Lupillo Castañeda"], correct: 0, desc: "Carlos Hermosillo anotó el penal definitorio con sangre en el rostro." },
  { q: "¿Cuál DT logró el bicampeonato 1978-1979 y 1979-1980?", options: ["Ignacio Trelles","Jorge Marik","Raúl Cárdenas","Enrique Meza"], correct: 0, desc: "Don Ignacio Trelles dirigió majestuosamente esos planteles celestes." },
  { q: "¿En qué estadio ejerce su localía Cruz Azul en el Clausura 2026?", options: ["Estadio Olímpico Universitario","Estadio Ciudad de los Deportes","Estadio Azteca","Estadio Corregidora"], correct: 1, desc: "Cruz Azul juega de local en el Estadio Ciudad de los Deportes." },
  { q: "¿Quién es el arquero titular colombiano destacado por su juego de pies?", options: ["Kevin Mier","Andrés Gudiño","Emmanuel Ochoa","Camilo Vargas"], correct: 0, desc: "Kevin Mier se ha consolidado como figura indiscutible del arco azul." },
  { q: "¿Cómo se denomina la maldición de perder finales en los últimos minutos?", options: ["Subcampeonitis","La maldición azul","Cruzazuleadas","Azulazos"], correct: 2, desc: "'Cruzazulear' se usa para denotar perder algo casi asegurado en el último suspiro." },
  { q: "¿Qué rival venció a Cruz Azul en la final de la Copa Libertadores 2001?", options: ["Boca Juniors","River Plate","Palmeiras","São Paulo"], correct: 0, desc: "Boca Juniors ganó en penales tras caer 1-0 en La Bombonera." },
  { q: "¿Qué mediocampista histórico usaba el dorsal 10 y era apodado 'El Chaco'?", options: ["Christian Giménez","César Delgado","Ángel Morales","Mauro Formica"], correct: 0, desc: "Christian 'Chaco' Giménez portó con jerarquía la camiseta número 10 por casi una década." },
  { q: "¿Quién de los delanteros actuales es originario de Nigeria?", options: ["Luka Romero","Giorgos Giakoumakis","Nicolás Ibáñez","Christian Ebere"], correct: 3, desc: "Christian Ebere es nigeriano y titular del ataque azul en esta liguilla." },
];

// ----------------------------------------------------------------
//  DATA: ADIVINA AL JUGADOR
// ----------------------------------------------------------------
const adivinaPool = [
  { name: "Kevin Mier",           pos: "PORTERO",        c1: "Es de origen colombiano y destaca por su espectacular juego de pies.",      c2: "Llegó al club tras grandes actuaciones con Atlético Nacional en su país natal." },
  { name: "Willer Ditta",         pos: "DEFENSA",        c1: "Defensa central colombiano con gran corpulencia física y velocidad de reacción.", c2: "Es líder absoluto en los duelos de uno contra uno terrestre y aéreo." },
  { name: "Gonzalo Piovi",        pos: "DEFENSA",        c1: "Defensor argentino zurdo de excelente técnica para salir jugando desde el fondo.", c2: "Destaca por sus trazos de larga distancia e impecables cobros de penal." },
  { name: "Jesús Orozco Chiquete",pos: "DEFENSA",        c1: "Joven baluarte defensivo mexicano que se desempeña como central o lateral izquierdo.", c2: "Su apodo termina en 'Chiquete' y tiene una alta proyección europea." },
  { name: "Charly Rodríguez",     pos: "CENTROCAMPISTA", c1: "Fino mediocentro creador mexicano que lleva la número 19 con un toque magistral.", c2: "Es pilar del mediocampo y un constante seleccionado nacional de México." },
  { name: "Carlos Rodolfo Rotondi",pos: "DELANTERO",     c1: "Atacante argentino conocido por su entrega incondicional por la banda izquierda.", c2: "Su festejo lleno de garra y sus desbordes enamoraron a la afición." },
  { name: "Christian Ebere",      pos: "DELANTERO",      c1: "Se consagró como el delantero centro titular en la liguilla de Huiqui.", c2: "Es de origen nigeriano y viste la camiseta dorsal número 11." },
  { name: "Luka Romero",          pos: "DELANTERO",      c1: "Joven extremo habilidoso nacido en Durango pero de nacionalidad argentina.", c2: "Ha jugado en grandes clubes europeos como Lazio y el AC Milan." },
];

// ================================================================
//  NAVEGACIÓN
// ================================================================
function navigateTo(sectionId) {
  document.querySelectorAll(".app-section").forEach((s) => s.classList.add("hidden"));

  const target = document.getElementById(`section-${sectionId}`);
  if (target) {
    target.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".nav-link").forEach((link) => {
    const isActive = link.getAttribute("data-target") === sectionId;
    link.classList.toggle("text-white", isActive);
    link.classList.toggle("border-b-2", isActive);
    link.classList.toggle("border-celeste-500", isActive);
    link.classList.toggle("text-slate-300", !isActive);
  });

  document.getElementById("mobileMenu")?.classList.add("hidden");
}

// ================================================================
//  MODAL DE JUGADOR
// ================================================================
function openPlayerModal(playerName) {
  const data = playerDetails[playerName];
  if (!data) return;

  document.getElementById("modal-name").innerText        = data.name;
  document.getElementById("modal-jersey").innerText      = `#${data.jersey}`;
  document.getElementById("modal-position").innerText    = data.pos;
  document.getElementById("modal-nationality").innerText = data.nationality;
  document.getElementById("modal-stat-pj").innerText     = data.pj;
  document.getElementById("modal-stat-dynamic-label").innerText = data.dynLabel;
  document.getElementById("modal-stat-dynamic-val").innerText   = data.dynVal;
  document.getElementById("modal-stat-val").innerText    = data.val;
  document.getElementById("modal-bio").innerText         = data.bio;

  document.getElementById("modal-icon").className = `fa-solid ${data.icon}`;
  document.getElementById("playerModal").classList.remove("hidden");
}

function closePlayerModal() {
  document.getElementById("playerModal").classList.add("hidden");
}

// ================================================================
//  JUEGO 1 — TRIVIA
// ================================================================
let currentTriviaIndex = 0;
let score = 0;

function initTrivia() {
  currentTriviaIndex = 0;
  score = 0;
  document.getElementById("trivia-score").innerText = "0";
  document.getElementById("trivia-results").classList.add("hidden");
  document.getElementById("trivia-question-box").classList.remove("hidden");
  showTriviaQuestion();
}

function showTriviaQuestion() {
  document.getElementById("trivia-current").innerText = currentTriviaIndex + 1;
  document.getElementById("trivia-progress-bar").style.width =
    `${(currentTriviaIndex / 20) * 100}%`;

  const qData = triviaQuestions[currentTriviaIndex];
  document.getElementById("trivia-question").innerText = qData.q;

  const container = document.getElementById("trivia-answers");
  container.innerHTML = "";

  qData.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className =
      "w-full text-left bg-slate-900 hover:bg-slate-800 p-3.5 rounded-xl border border-slate-800 " +
      "hover:border-celeste-500/50 text-slate-300 hover:text-white font-medium transition-all " +
      "text-xs sm:text-sm flex items-center justify-between group";
    btn.innerHTML = `<span>${opt}</span><i class="fa-solid fa-circle-chevron-right opacity-0 group-hover:opacity-100 text-celeste-500 transition-opacity"></i>`;
    btn.onclick = () => submitAnswer(idx);
    container.appendChild(btn);
  });
}

function submitAnswer(idx) {
  const qData = triviaQuestions[currentTriviaIndex];
  const correct = idx === qData.correct;
  if (correct) {
    score++;
    document.getElementById("trivia-score").innerText = score;
    showFeedback(true, "¡Elección Correcta!", qData.desc);
  } else {
    showFeedback(
      false,
      "Respuesta Incorrecta",
      `La respuesta correcta era: <strong>${qData.options[qData.correct]}</strong>.<br><br>${qData.desc}`
    );
  }
}

function showFeedback(isCorrect, title, message) {
  const overlay = document.getElementById("trivia-feedback");
  const icon    = document.getElementById("feedback-icon");
  const titleEl = document.getElementById("feedback-title");
  const textEl  = document.getElementById("feedback-text");

  icon.innerHTML = isCorrect
    ? `<i class="fa-solid fa-circle-check text-emerald-400"></i>`
    : `<i class="fa-solid fa-circle-xmark text-rojoAzul"></i>`;

  titleEl.className = `text-xl font-bold mb-1 ${isCorrect ? "text-emerald-400" : "text-rojoAzul"}`;
  titleEl.innerText = title;
  textEl.innerHTML  = message;
  overlay.classList.remove("hidden");
}

function nextTriviaQuestion() {
  document.getElementById("trivia-feedback").classList.add("hidden");
  currentTriviaIndex++;

  if (currentTriviaIndex < 20) {
    showTriviaQuestion();
  } else {
    document.getElementById("trivia-progress-bar").style.width = "100%";
    document.getElementById("trivia-question-box").classList.add("hidden");
    document.getElementById("trivia-results").classList.remove("hidden");

    document.getElementById("results-correct").innerText = score;
    const pct = Math.round((score / 20) * 100);
    document.getElementById("results-pct").innerText = `${pct}%`;

    const verdictEl = document.getElementById("results-verdict");
    if (score === 20) {
      verdictEl.innerText = "¡Eres una deidad cementera al nivel de Joel Huiqui! Perfecto.";
      verdictEl.className = "text-sm font-bold text-amber-400";
    } else if (score >= 15) {
      verdictEl.innerText = "¡Fanático de hueso colorado! Sabes muchísimo de la historia celeste.";
      verdictEl.className = "text-sm font-bold text-emerald-400";
    } else if (score >= 10) {
      verdictEl.innerText = "¡Buen aficionado! Conoces las mejores gestas pero hay detalles por pulir.";
      verdictEl.className = "text-sm font-bold text-celeste-400";
    } else {
      verdictEl.innerText = "Parece que te hace falta sintonizar más partidos y empaparte de historia.";
      verdictEl.className = "text-sm font-bold text-rojoAzul";
    }
  }
}

function restartTrivia() { initTrivia(); }

// ================================================================
//  JUEGO 2 — MEMORAMA
// ================================================================
const memoItems = [
  { icon: "🏆", label: "Copa"      },
  { icon: "⚡", label: "La Máquina" },
  { icon: "⭐", label: "Novena"    },
  { icon: "🐱", label: "Gato Marín"},
  { icon: "👷", label: "Cemento"   },
  { icon: "🔥", label: "Huiqui"    },
];

let memoCards    = [];
let flippedCards = [];
let matchedCount = 0;
let memoMoves    = 0;
let lockBoard    = false;

function initMemorama() {
  const board = document.getElementById("memorama-board");
  document.getElementById("memorama-win").classList.add("hidden");
  board.innerHTML = "";
  flippedCards = []; matchedCount = 0; memoMoves = 0; lockBoard = false;
  document.getElementById("memo-moves").innerText = "0";

  memoCards = [...memoItems, ...memoItems].sort(() => Math.random() - 0.5);

  memoCards.forEach((item, index) => {
    const card = document.createElement("div");
    card.className =
      "h-20 sm:h-24 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer " +
      "relative overflow-hidden transition-all duration-300 hover:border-celeste-500/50 " +
      "select-none group perspective flex items-center justify-center";
    card.setAttribute("data-id", index);

    card.innerHTML = `
      <div class="w-full h-full preserve-3d transition-transform duration-500 absolute inset-0 flex items-center justify-center memo-card-inner" id="card-inner-${index}">
        <div class="absolute w-full h-full bg-slate-900 flex flex-col items-center justify-center backface-hidden border border-slate-800 rounded-xl">
          <span class="text-lg font-bold text-celeste-500">CA</span>
          <span class="text-[7px] text-slate-600 font-bold uppercase tracking-wider">Cruz Azul</span>
        </div>
        <div class="absolute w-full h-full bg-celeste-950/40 flex flex-col items-center justify-center backface-hidden rotate-y-180 border border-celeste-500/50 rounded-xl">
          <span class="text-2xl">${item.icon}</span>
          <span class="text-[7px] text-slate-300 font-bold mt-1 uppercase text-center px-1">${item.label}</span>
        </div>
      </div>`;

    card.addEventListener("click", () => handleCardClick(index, item));
    board.appendChild(card);
  });
}

function handleCardClick(index, item) {
  if (lockBoard) return;
  if (flippedCards.some((fc) => fc.index === index)) return;

  document.getElementById(`card-inner-${index}`).style.transform = "rotateY(180deg)";
  flippedCards.push({ index, item });

  if (flippedCards.length === 2) {
    memoMoves++;
    document.getElementById("memo-moves").innerText = memoMoves;
    checkMatch();
  }
}

function checkMatch() {
  lockBoard = true;
  const [first, second] = flippedCards;

  if (first.item.label === second.item.label) {
    matchedCount += 2;
    flippedCards = [];
    lockBoard    = false;

    if (matchedCount === memoCards.length) {
      document.getElementById("memorama-win").classList.remove("hidden");
      document.getElementById("memo-win-moves").innerText = memoMoves;
    }
  } else {
    setTimeout(() => {
      document.getElementById(`card-inner-${first.index}`).style.transform  = "rotateY(0deg)";
      document.getElementById(`card-inner-${second.index}`).style.transform = "rotateY(0deg)";
      flippedCards = [];
      lockBoard    = false;
    }, 800);
  }
}

// ================================================================
//  JUEGO 3 — ADIVINA AL JUGADOR
// ================================================================
let currentAdivinaIndex = 0;

function initAdivina() {
  currentAdivinaIndex = Math.floor(Math.random() * adivinaPool.length);
  showAdivinaQuestion();
}

function showAdivinaQuestion() {
  const player = adivinaPool[currentAdivinaIndex];
  document.getElementById("adivina-position-tag").innerText = player.pos;
  document.getElementById("adivina-clue1").innerText = player.c1;
  document.getElementById("adivina-clue2").innerText = player.c2;

  const resultMsg = document.getElementById("adivina-result-msg");
  resultMsg.className = "hidden p-3 rounded-lg text-xs font-bold mb-4";
  resultMsg.innerText = "";

  const wrongPool = [
    "Jesús Orozco Chiquete","Charly Rodríguez","Willer Ditta",
    "Mateo Levy","Érik Lira","Carlos Rodolfo Rotondi",
    "Kevin Mier","José Paradela","Luka Romero","Nicolás Ibáñez",
  ].filter((n) => n !== player.name);

  const choices = [
    player.name,
    ...wrongPool.sort(() => Math.random() - 0.5).slice(0, 3),
  ].sort(() => Math.random() - 0.5);

  const grid = document.getElementById("adivina-options");
  grid.innerHTML = "";
  choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.className =
      "bg-slate-900 hover:bg-celeste-800 text-slate-100 font-semibold py-2 px-3 " +
      "rounded-xl border border-slate-800 hover:border-celeste-500 transition-all text-xs";
    btn.innerText = choice;
    btn.onclick = () => submitAdivina(choice, player.name);
    grid.appendChild(btn);
  });
}

function submitAdivina(chosen, correct) {
  const msg = document.getElementById("adivina-result-msg");
  msg.classList.remove("hidden");
  if (chosen === correct) {
    msg.className = "p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-center text-xs font-bold text-emerald-400 mb-4";
    msg.innerHTML = `<i class="fa-solid fa-circle-check mr-1"></i> ¡Correcto! Es ${correct}. ¡Qué gran ojo tienes!`;
  } else {
    msg.className = "p-3 bg-rojoAzul/10 border border-rojoAzul/30 rounded-xl text-center text-xs font-bold text-rojoAzul mb-4";
    msg.innerHTML = `<i class="fa-solid fa-circle-xmark mr-1"></i> Incorrecto. La respuesta era <strong>${correct}</strong>.`;
  }
}

function nextAdivina() {
  let next = Math.floor(Math.random() * adivinaPool.length);
  while (next === currentAdivinaIndex) next = Math.floor(Math.random() * adivinaPool.length);
  currentAdivinaIndex = next;
  showAdivinaQuestion();
}

// ================================================================
//  SELECTOR DE MODO DE JUEGO
// ================================================================
function switchGameMode(mode) {
  ["trivia", "memorama", "adivina"].forEach((t) => {
    document.getElementById(`tab-${t}`).className =
      "px-5 py-2.5 rounded-xl font-bold bg-slate-950 text-slate-300 hover:bg-slate-900 text-xs sm:text-sm transition-all flex items-center gap-1.5";
    document.getElementById(`game-${t}-panel`).classList.add("hidden");
  });

  document.getElementById(`tab-${mode}`).className =
    "px-5 py-2.5 rounded-xl font-bold bg-celeste-700 text-white text-xs sm:text-sm transition-all flex items-center gap-1.5 shadow-md shadow-celeste-700/20";
  document.getElementById(`game-${mode}-panel`).classList.remove("hidden");

  if (mode === "memorama")  initMemorama();
  if (mode === "adivina")   initAdivina();
}

// ================================================================
//  TOAST HELPER (para notificaciones de Firebase)
// ================================================================
function showToast(message, type = "success") {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className =
      "fixed bottom-6 right-6 z-[9999] px-4 py-3 rounded-xl text-xs font-bold shadow-xl " +
      "text-white border transition-all";
    document.body.appendChild(toast);
  }
  toast.className =
    `fixed bottom-6 right-6 z-[9999] px-4 py-3 rounded-xl text-xs font-bold shadow-xl ` +
    `text-white border ${type === "success" ? "bg-emerald-700 border-emerald-500" : "bg-rojoAzul border-red-400"}`;
  toast.innerText = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

// ================================================================
//  INICIALIZACIÓN GLOBAL
// ================================================================
document.addEventListener("DOMContentLoaded", () => {
  navigateTo("inicio");
  initTrivia();
  initMemorama();
  initAdivina();

  const btn  = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");
  btn?.addEventListener("click", () => menu?.classList.toggle("hidden"));
});

// Exponer funciones al scope global (usadas desde onclick en HTML)
window.navigateTo        = navigateTo;
window.openPlayerModal   = openPlayerModal;
window.closePlayerModal  = closePlayerModal;
window.submitAnswer      = submitAnswer;
window.nextTriviaQuestion= nextTriviaQuestion;
window.restartTrivia     = restartTrivia;
window.initMemorama      = initMemorama;
window.nextAdivina       = nextAdivina;
window.switchGameMode    = switchGameMode;
window.showToast         = showToast;
