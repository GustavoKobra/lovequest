export interface KamasutraPosition {
  id: number;
  name: string;
  rarity: "COMMON" | "RARE" | "EPIC";
  xp: number;
  coins: number;
  unlocked: boolean;
  category: "Sentada" | "Deitada" | "De Pé" | "Aconchegante" | "Intensa" | "Acrobática";
  image: string;
  description: string;
  steps: string[];
  tips: string;
}

// Gerador de imagens vetoriais SVG exclusivas para cada posição
function getPositionImage(id: number, name: string, category: string, rarity: string): string {
  const mainColor = rarity === "EPIC" ? "%23a855f7" : rarity === "RARE" ? "%2306b6d4" : "%23f43f5e";
  const glowColor = rarity === "EPIC" ? "%23c084fc" : rarity === "RARE" ? "%2322d3ee" : "%23fb7185";
  const bgGradientStart = "%23180b24";
  const bgGradientEnd = "%23090310";

  let accentElements = "";

  if (category === "Sentada") {
    accentElements = `<path d='M160 200 C160 160, 180 130, 200 120 C220 130, 240 160, 240 200 Z' fill='none' stroke='${mainColor}' stroke-width='4'/>
      <circle cx='200' cy='95' r='18' fill='none' stroke='${glowColor}' stroke-width='3' opacity='0.9'/>
      <path d='M170 150 Q200 120 230 150' fill='none' stroke='${glowColor}' stroke-width='3' stroke-linecap='round'/>`;
  } else if (category === "Deitada" || category === "Aconchegante") {
    accentElements = `<path d='M110 160 Q200 120 290 160' fill='none' stroke='${glowColor}' stroke-width='5' stroke-linecap='round'/>
      <circle cx='140' cy='140' r='16' fill='none' stroke='${mainColor}' stroke-width='3'/>
      <circle cx='175' cy='135' r='16' fill='none' stroke='${glowColor}' stroke-width='3'/>`;
  } else if (category === "De Pé") {
    accentElements = `<path d='M185 230 L185 120 Q200 90 215 120 L215 230' fill='none' stroke='${mainColor}' stroke-width='4'/>
      <path d='M165 150 Q200 100 235 150' fill='none' stroke='${glowColor}' stroke-width='4' stroke-linecap='round'/>
      <circle cx='200' cy='85' r='18' fill='none' stroke='${glowColor}' stroke-width='3'/>`;
  } else if (category === "Acrobática") {
    accentElements = `<path d='M100 210 Q200 80 300 210' fill='none' stroke='${glowColor}' stroke-width='5' stroke-linecap='round'/>
      <path d='M130 185 Q200 110 270 185' fill='none' stroke='${mainColor}' stroke-width='3' stroke-linecap='round'/>
      <circle cx='200' cy='125' r='16' fill='none' stroke='%23eab308' stroke-width='3'/>`;
  } else {
    accentElements = `<path d='M120 220 Q200 100 280 170' fill='none' stroke='${mainColor}' stroke-width='5' stroke-linecap='round'/>
      <circle cx='175' cy='125' r='16' fill='none' stroke='${glowColor}' stroke-width='3'/>
      <circle cx='220' cy='145' r='14' fill='none' stroke='%23eab308' stroke-width='3'/>`;
  }

  const scale = 0.88 + ((id % 6) * 0.04);
  const opacity = 0.35 + ((id % 4) * 0.15);

  const cleanName = name.replace(/'/g, "");

  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'>
    <defs>
      <linearGradient id='bg_${id}' x1='0%' y1='0%' x2='100%' y2='100%'>
        <stop offset='0%' stop-color='${bgGradientStart}'/>
        <stop offset='100%' stop-color='${bgGradientEnd}'/>
      </linearGradient>
      <radialGradient id='glow_${id}' cx='50%' cy='50%' r='50%'>
        <stop offset='0%' stop-color='${glowColor}' stop-opacity='0.35'/>
        <stop offset='100%' stop-color='${bgGradientStart}' stop-opacity='0'/>
      </radialGradient>
    </defs>
    
    <rect width='100%' height='100%' fill='url(%23bg_${id})'/>
    <circle cx='200' cy='140' r='110' fill='url(%23glow_${id})'/>
    
    <rect x='15' y='15' width='370' height='270' rx='16' fill='none' stroke='${mainColor}' stroke-width='1.5' stroke-dasharray='6 4' opacity='0.3'/>
    
    <g transform='translate(0, -10) scale(${scale})' transform-origin='200 140'>
      ${accentElements}
      <path d='M200 130 C205 120, 220 120, 225 133 C230 145, 200 160, 200 170 C200 160, 170 145, 175 133 C180 120, 195 120, 200 130 Z' fill='${mainColor}' opacity='${opacity}'/>
    </g>

    <rect x='325' y='25' width='50' height='24' rx='12' fill='%23000000' opacity='0.75'/>
    <text x='350' y='41' text-anchor='middle' fill='%23eab308' font-size='11' font-family='sans-serif' font-weight='900'>%23${id}</text>
    
    <text x='200' y='265' text-anchor='middle' fill='%23ffffff' font-size='15' font-family='sans-serif' font-weight='bold' opacity='0.95'>${encodeURIComponent(cleanName)}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${svg}`;
}

const POSITION_NAMES = [
  "A Flor Fixa", "O Lótus", "A Aranha", "O Tigre Saltador", "O Cavalo", 
  "A Tesoura", "O Arco", "A União Apertada", "O Barco Oscilante", "O Cãozinho", 
  "O Elefante", "A Montanha", "O Moinho de Vento", "O Caranguejo", "O Bambu Rachado", 
  "A Fechadura", "O Nó Cego", "A Ostra", "A Árvore", "A Deusa", 
  "A Serpente", "O Pavão", "A Andorinha", "A Roda Rápida", "O Balanço", 
  "O Sapo", "A Gaze", "O Bico do Pássaro", "O Voo do Pássaro", "O Leão", 
  "O Tigre em Pé", "A Meia Lua", "O Templo", "O Cacto", "A Fênix", 
  "O Pescador", "O Cavalo Selvagem", "A Borboleta", "O Dragão", "A Dança Lenta", 
  "A Coroa", "O Mergulho", "O Abraço Aconchegante", "O Eclipse", "O Giro da Terra", 
  "A Pérola", "O Cisne", "O Raio", "O Casulo", "A Cadeira do Amor", 
  "A Espada", "A Constelação", "O Vento do Deserto", "O Tridente", "O Escudo", 
  "O Diamante", "A Queda Livre", "O Furacão", "A Nuvem", "A Chuva Fina", 
  "A Aurora", "O Vulcão", "O Rio", "O Oceano Profundo"
];

const CATEGORIES: ("Sentada" | "Deitada" | "De Pé" | "Aconchegante" | "Intensa" | "Acrobática")[] = [
  "Sentada", "Deitada", "De Pé", "Aconchegante", "Intensa", "Acrobática"
];

export const KAMASUTRA_POSITIONS: KamasutraPosition[] = POSITION_NAMES.map((name, index) => {
  const id = index + 1;
  const category = CATEGORIES[index % CATEGORIES.length];
  const rarity: "COMMON" | "RARE" | "EPIC" = id % 5 === 0 ? "EPIC" : (id % 2 === 0 ? "RARE" : "COMMON");
  
  const xp = rarity === "EPIC" ? 500 + (id * 5) : (rarity === "RARE" ? 250 + (id * 2) : 100 + id);
  const coins = Math.round(xp / 5);
  const image = getPositionImage(id, name, category, rarity);

  let description = "";
  let steps: string[] = [];
  let tips = "";

  if (category === "Sentada") {
    description = `Posição íntima de contato direto. Um dos parceiros fica sentado e o outro posiciona-se no colo de frente ou levemente reclinado.`;
    steps = [
      "O parceiro base senta-se confortavelmente na cama em postura ereta.",
      "O parceiro por cima senta-se no colo de frente, envolvendo a cintura com as pernas.",
      "Abraçem o pescoço e a cintura mantendo os corpos colados.",
      "Movimentem o quadril suavemente em ritmo lento e sincronizado."
    ];
    tips = "Dica de Ouro: Mantenham contato visual direto e aproveitem para sussurrar no ouvido.";
  } else if (category === "Deitada" || category === "Aconchegante") {
    description = `Posição relaxante e de muito carinho. Ideal para momentos românticos e conversas sussurradas.`;
    steps = [
      "Deitem-se ambos confortavelmente de lado ou de costas na cama.",
      "Entrelacem os braços e as pernas para manter a proximidade física.",
      "Realizem movimentos suaves e ritmados sem pressa.",
      "Mantenham os corpos relaxados para maior conforto lombar."
    ],
    tips = "Dica de Ouro: Coloquem um travesseiro macio sob a cintura para um apoio perfeito.";
  } else if (category === "De Pé") {
    description = `Posição dinâmica e cheia de paixão, estimulando a intensidade e a elevação dos corpos.`;
    steps = [
      "Fiquem em pé frente a frente próximo a uma parede ou superfície firme.",
      "O parceiro eleva o acompanhante segurando firmemente sob as coxas.",
      "O parceiro elevado abraça a cintura com as pernas.",
      "Mantenham o equilíbrio com apoio nos ombros."
    ];
    tips = "Dica de Ouro: Usem a borda da cama ou mesa alta como apoio para diminuir o cansaço dos braços.";
  } else if (category === "Acrobática") {
    description = `Posição desafiadora de rotação e ângulos marcantes que estimula novos pontos de prazer.`;
    steps = [
      "Um dos parceiros fica deitado com apoio de almofadas sob o quadril.",
      "Flexionem as pernas em ângulo elevado mantendo os pés firmes.",
      "O parceiro aproxima-se controlando a profundidade e a inclinação.",
      "Mantenham o movimento contínuo e compassado."
    ];
    tips = "Dica de Ouro: Vão devagar no início para encontrar o ângulo exato de maior conforto.";
  } else {
    description = `Posição vigorosa e envolvente com ritmo acelerado e grande cumplicidade corporal.`;
    steps = [
      "Posicionem-se em um ângulo inclinado com firmeza nas mãos e joelhos.",
      "Ajustem a altura do quadril para um encaixe natural.",
      "Movimentem-se de forma cadenciada variando a pressão.",
      "Troquem carícias nas costas e quadril durante o ritmo."
    ];
    tips = "Dica de Ouro: Resporem em sintonia para amplificar a sensação de união do casal.";
  }

  return {
    id,
    name,
    rarity,
    xp,
    coins,
    unlocked: id <= 2, // As 2 primeiras começam liberadas
    category,
    image,
    description,
    steps,
    tips
  };
});
