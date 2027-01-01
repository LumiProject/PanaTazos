// EDITA AQUÍ: textos, enlaces, cartas y pociones. Sincronízalo con tu config.py.
const DATOS = {
  enlaces: {
    invitar: "https://discord.com/oauth2/authorize?client_id=1586114695461601303&permissions=8&integration_type=0&scope=bot+applications.commands",
    soporte: "https://discord.gg/wzBBQ574Ma",
  },
  codigoInvitacion: "wzBBQ574Ma",
  estadoBot: "Lumi Project · motor táctico en integración", // texto manual, no es en vivo

  elementos: [ // en orden: cada uno vence al siguiente
    { id: "noche", nombre: "Noche", img: "assets/chicas/noche.png" },
    { id: "dia", nombre: "Día", img: "assets/chicas/dia.png" },
    { id: "caos", nombre: "Caos", img: "assets/chicas/caos.png" },
    { id: "chill", nombre: "Chill", img: "assets/chicas/chill.png" },
  ],
  rarezas: ["⚪ Común", "🟣 Legendaria", "🌈 Mítica"], // revisa que los nombres coincidan con tu bot

  etapas: [
    { titulo: "Sobres", comando: "/sobre", regla: "Cada sobre tiene 20% de probabilidad de traer una poción." },
    { titulo: "Pociones y misiones", comando: "/pociones", regla: "Los relojes no se usan si tu sobre gratis ya está listo." },
    { titulo: "Mazo y habilidades", comando: "", regla: "Elige tus cartas y aprovecha la ventaja elemental: +20% de daño." },
    { titulo: "Duelos y mercado", comando: "/guia", regla: "Aprende a duelar con la guía privada de 5 páginas." },
  ],

  pociones: [
    { nombre: "🍀 Suerte", efecto: "Legendaria 6% → 12% · Mítica 1% → 3%" },
    { nombre: "⏱️ Reloj corto", efecto: "Reloj de 30 minutos" },
    { nombre: "⌛ Reloj largo", efecto: "Reloj de 1 hora" },
  ],

  // Para usar tus láminas reales: guarda la imagen en assets/guia/ y escribe su ruta en "imagen".
  guia: [
    { titulo: "Consigue cartas", texto: "Abre sobres con /sobre y arma tu colección.", chica: "dia", img: "assets/chicas/dia.png", imagen: "assets/guia/lamina1.png" },
    { titulo: "Elementos", texto: "Noche > Día > Caos > Chill > Noche. La ventaja da +20% de daño.", chica: "noche", img: "assets/chicas/noche.png", imagen: "assets/guia/lamina2.png" },
    { titulo: "Combate rápido", texto: "Se juega por rondas y hay margen de victoria.", chica: "caos", img: "assets/chicas/caos.png", imagen: "assets/guia/lamina3.png" },
    { titulo: "Modo táctico", texto: "En integración: turnos, LP, ATK/DEF, cartas boca abajo y sacrificios.", chica: "chill", img: "assets/chicas/chill.png", imagen: "assets/guia/lamina4.png" },
    { titulo: "Pociones", texto: "Suerte mejora tus probabilidades. Los relojes aceleran tu sobre gratis.", chica: "dia", img: "assets/chicas/dia.png", imagen: "assets/guia/lamina5.png" },
  ],

  motor: [
    { nombre: "arena.py", estado: "En integración" },
    { nombre: "motor_duelo.py", estado: "En integración" },
    { nombre: "tablero.py", estado: "En integración" },
    { nombre: "/jefe", estado: "Pendiente" },
  ],

  // Una entrada por carta: 4 base + extras (carta1..carta4) sin repetir en el álbum.
  cartas: [
    { nombre: "Pana Lunar", el: "noche", rareza: 2, atk: 1500, def: 1200, imagen: "assets/chicas/noche.png" },
    { nombre: "Pana Solar", el: "dia", rareza: 1, atk: 1300, def: 1100, imagen: "assets/chicas/dia.png" },
    { nombre: "Pana Travieso", el: "caos", rareza: 0, atk: 1200, def: 800, imagen: "assets/chicas/caos.png" },
    { nombre: "Pana Relax", el: "chill", rareza: 1, atk: 900, def: 1600, imagen: "assets/chicas/chill.png" },
    { nombre: "Carta Extra 1", el: "noche", rareza: 1, atk: 1400, def: 1100, imagen: "assets/chicas/carta1.gif" },
    { nombre: "Carta Extra 2", el: "dia", rareza: 0, atk: 1150, def: 1250, imagen: "assets/chicas/carta2.png" },
    { nombre: "Carta Extra 3", el: "caos", rareza: 2, atk: 1650, def: 950, imagen: "assets/chicas/carta3.png" },
    { nombre: "Carta Extra 4", el: "chill", rareza: 1, atk: 1000, def: 1550, imagen: "assets/chicas/carta4.png" },
  ],
};
