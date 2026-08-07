export interface MissionData {
  id: string;
  title: string;
  description: string;
  category: "Carinho" | "Diversão" | "Conexão" | "Date" | "Romântica" | "Ousada";
  xp: number;
  coins: number;
  difficulty: "Fácil" | "Médio" | "Difícil";
}

export const MISSIONS_LIST: MissionData[] = [
  {
    id: "m1",
    title: "Café da manhã na cama",
    description: "Surpreenda seu amor levando um café da manhã completo na cama.",
    category: "Carinho",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m2",
    title: "Cozinhar juntos",
    description: "Preparem uma refeição nova juntos do zero, sem pedir delivery.",
    category: "Diversão",
    xp: 200,
    coins: 40,
    difficulty: "Médio"
  },
  {
    id: "m3",
    title: "30 minutos de conversa profunda",
    description: "Sentem-se sem celulares e conversem sobre sonhos, planos ou memórias por 30 minutos.",
    category: "Conexão",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m4",
    title: "Planejar um Date Surpresa",
    description: "Organize um encontro inteiramente surpresa para o seu parceiro.",
    category: "Date",
    xp: 500,
    coins: 100,
    difficulty: "Difícil"
  },
  {
    id: "m5",
    title: "Escrever uma carta de amor",
    description: "Escreva uma carta física detalhando o que você mais ama no outro e entregue-a.",
    category: "Romântica",
    xp: 250,
    coins: 50,
    difficulty: "Médio"
  },
  {
    id: "m6",
    title: "Massagem relaxante de 20 min",
    description: "Faça uma massagem completa nas costas e ombros do seu amor.",
    category: "Carinho",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m7",
    title: "Maratona de jogos ou videogame",
    description: "Passem uma noite inteira jogando jogos de tabuleiro ou videogame cooperativo juntos.",
    category: "Diversão",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m8",
    title: "Aulas de dança na sala",
    description: "Coloquem um tutorial no YouTube e tentem aprender um estilo de dança novo juntos.",
    category: "Diversão",
    xp: 300,
    coins: 60,
    difficulty: "Médio"
  },
  {
    id: "m9",
    title: "Desafio do Olhar",
    description: "Fiquem se olhando nos olhos por 3 minutos seguidos sem rir ou desviar o olhar.",
    category: "Conexão",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m10",
    title: "Massagem sensorial",
    description: "Use óleos, velas aromatizadas e música suave para uma massagem super especial.",
    category: "Ousada",
    xp: 400,
    coins: 80,
    difficulty: "Médio"
  },
  {
    id: "m11",
    title: "Bilhete no Espelho",
    description: "Escreva uma mensagem carinhosa com batom ou post-it no espelho do banheiro.",
    category: "Romântica",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m12",
    title: "Playlist Compartilhada",
    description: "Criem uma playlist de música juntos com músicas que lembram a história de vocês.",
    category: "Conexão",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m13",
    title: "Massagem nos Pés",
    description: "Faça um escalda-pés ou uma massagem relaxante nos pés do outro após um dia cansativo.",
    category: "Carinho",
    xp: 120,
    coins: 25,
    difficulty: "Fácil"
  },
  {
    id: "m14",
    title: "Piquenique na Sala",
    description: "Montem um piquenique improvisado no tapete da sala para jantarem de forma diferente.",
    category: "Diversão",
    xp: 200,
    coins: 40,
    difficulty: "Médio"
  },
  {
    id: "m15",
    title: "Elogio Inesperado",
    description: "Mande um áudio no meio do dia apenas elogiando algo específico no seu parceiro(a).",
    category: "Conexão",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m16",
    title: "Caminhada a Dois",
    description: "Façam uma caminhada de 20 minutos de mãos dadas pelo bairro no fim da tarde.",
    category: "Conexão",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m17",
    title: "Noite sem Telas",
    description: "Passem a noite toda sem usar redes sociais, celulares ou assistir TV, curtindo a presença um do outro.",
    category: "Conexão",
    xp: 250,
    coins: 50,
    difficulty: "Médio"
  },
  {
    id: "m18",
    title: "Lembrancinha de mercado",
    description: "Traga o doce, chocolate ou salgadinho favorito do seu amor ao voltar do mercado ou trabalho.",
    category: "Carinho",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m19",
    title: "Ajudar na tarefa chata",
    description: "Assuma e faça uma tarefa doméstica que seu amor detesta fazer (como lavar a louça ou passar pano).",
    category: "Carinho",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m20",
    title: "Cinema em casa premium",
    description: "Preparem pipoca, apaguem as luzes e assistam a um filme novo abraçadinhos debaixo das cobertas.",
    category: "Diversão",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m21",
    title: "Preparar lanche surpresa",
    description: "Prepare um lanche caprichado de surpresa para o parceiro levar ao trabalho ou faculdade.",
    category: "Carinho",
    xp: 120,
    coins: 25,
    difficulty: "Fácil"
  },
  {
    id: "m22",
    title: "Carinho no cabelo",
    description: "Faça carinho no cabelo do seu amor por 15 minutos enquanto assistem algo juntos.",
    category: "Carinho",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m23",
    title: "Cobrir o parceiro",
    description: "Cubra seu amor com um cobertor quentinho quando ele(a) acabar dormindo no sofá.",
    category: "Carinho",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m24",
    title: "Massagem hidratante",
    description: "Faça uma massagem relaxante nas mãos do seu amor usando creme hidratante.",
    category: "Carinho",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m25",
    title: "Banho quente preparado",
    description: "Prepare um banho quente ou escalda-pés relaxante surpresa para o parceiro.",
    category: "Carinho",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m26",
    title: "Hidratar as costas",
    description: "Passe hidratante ou protetor solar com carinho nas costas do parceiro.",
    category: "Carinho",
    xp: 90,
    coins: 18,
    difficulty: "Fácil"
  },
  {
    id: "m27",
    title: "Servir o prato",
    description: "Monte o prato ou sirva a refeição do seu amor de forma carinhosa hoje.",
    category: "Carinho",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m28",
    title: "Ajeitar a cama",
    description: "Ajeite os travesseiros e a cama para o outro de forma aconchegante para deitar.",
    category: "Carinho",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m29",
    title: "Fruta descascada",
    description: "Corte ou descasque uma fruta que o outro gosta e sirva de surpresa.",
    category: "Carinho",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m30",
    title: "Beijo de bom dia longo",
    description: "Dê um beijo de bom dia demorado e carinhoso antes de levantarem da cama.",
    category: "Carinho",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m31",
    title: "Chá contra cansaço",
    description: "Prepare um chá relaxante ou prepare um escalda-pés para o outro após um dia estressante.",
    category: "Carinho",
    xp: 120,
    coins: 25,
    difficulty: "Fácil"
  },
  {
    id: "m32",
    title: "Massagem nas têmporas",
    description: "Faça uma massagem suave nas têmporas e testa para aliviar a tensão do seu amor.",
    category: "Carinho",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m33",
    title: "Passar a roupa",
    description: "Separe ou passe a roupa que o outro planeja vestir para o dia ou encontro.",
    category: "Carinho",
    xp: 120,
    coins: 25,
    difficulty: "Fácil"
  },
  {
    id: "m34",
    title: "Limpeza de acessórios",
    description: "Limpe os óculos, a tela do celular ou os fones de ouvido do parceiro.",
    category: "Carinho",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m35",
    title: "Bebida favorita surpresa",
    description: "Compre a bebida favorita do outro (suco, refrigerante ou água com gás) sem que ele(a) peça.",
    category: "Carinho",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m36",
    title: "Cafuné silencioso",
    description: "Dê um cafuné longo e silencioso na cama até o outro adormecer.",
    category: "Carinho",
    xp: 120,
    coins: 25,
    difficulty: "Fácil"
  },
  {
    id: "m37",
    title: "Garrafa de água cheia",
    description: "Encha a garrafa de água do outro e deixe fresquinha ao lado da cama ou mesa de trabalho.",
    category: "Carinho",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m38",
    title: "Toalha pronta",
    description: "Deixe uma toalha limpa e fofinha pronta antes do banho do outro.",
    category: "Carinho",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m39",
    title: "Carinho nas costas",
    description: "Faça carinho de leve nas costas do parceiro(a) por baixo da roupa por 10 minutos.",
    category: "Carinho",
    xp: 120,
    coins: 25,
    difficulty: "Fácil"
  },
  {
    id: "m40",
    title: "Companhia em tarefa chata",
    description: "Acompanhe o outro em um compromisso de rotina chato apenas para fazer companhia.",
    category: "Carinho",
    xp: 150,
    coins: 30,
    difficulty: "Médio"
  },
  {
    id: "m41",
    title: "Fotos engraçadas",
    description: "Tirem 3 fotos engraçadas juntos usando filtros malucos ou caretas no celular.",
    category: "Diversão",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m42",
    title: "Karaokê na sala",
    description: "Façam uma noite de karaokê cantando músicas antigas ou favoritas na sala.",
    category: "Diversão",
    xp: 180,
    coins: 35,
    difficulty: "Fácil"
  },
  {
    id: "m43",
    title: "Jogo de cartas com aposta",
    description: "Joguem um jogo de cartas rápido (como Uno ou baralho) valendo uma massagem.",
    category: "Diversão",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m44",
    title: "Imitar um ao outro",
    description: "Imitem os trejeitos, manias e falas um do outro por 10 minutos seguidos.",
    category: "Diversão",
    xp: 120,
    coins: 25,
    difficulty: "Fácil"
  },
  {
    id: "m45",
    title: "Jogo de mímica",
    description: "Joguem mímica rápida (um tenta fazer o outro adivinhar palavras).",
    category: "Diversão",
    xp: 120,
    coins: 25,
    difficulty: "Fácil"
  },
  {
    id: "m46",
    title: "Quebra-cabeça/Tabuleiro",
    description: "Passem a tarde montando um quebra-cabeça ou jogando um jogo de tabuleiro clássico.",
    category: "Diversão",
    xp: 200,
    coins: 40,
    difficulty: "Médio"
  },
  {
    id: "m47",
    title: "Maratona de memes",
    description: "Assistam a vídeos de comédia ou memes engraçados juntos até chorarem de rir.",
    category: "Diversão",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m48",
    title: "Competição de caretas",
    description: "Tirem fotos fazendo a melhor e mais feia careta possível e votem na melhor.",
    category: "Diversão",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m49",
    title: "Filme de terror no escuro",
    description: "Assistam a um filme de suspense ou terror no escuro, abraçadinhos no sofá.",
    category: "Diversão",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m50",
    title: "Desenho da infância",
    description: "Assistam a um desenho animado que marcou a infância de vocês enquanto comem pipoca.",
    category: "Diversão",
    xp: 120,
    coins: 25,
    difficulty: "Fácil"
  },
  {
    id: "m51",
    title: "Duelo de videogame",
    description: "Façam um campeonato de videogame clássico de corrida ou luta valendo cafuné.",
    category: "Diversão",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m52",
    title: "Desenhar de olhos fechados",
    description: "Tentem desenhar o retrato um do outro em 5 minutos sem olhar para a folha de papel.",
    category: "Diversão",
    xp: 130,
    coins: 26,
    difficulty: "Médio"
  },
  {
    id: "m53",
    title: "Forte de cobertores",
    description: "Façam uma cabana de cobertores e travesseiros na sala e fiquem dentro conversando.",
    category: "Diversão",
    xp: 180,
    coins: 35,
    difficulty: "Fácil"
  },
  {
    id: "m54",
    title: "Dança da adolescência",
    description: "Coloquem músicas de sucesso da época em que eram adolescentes e dancem na sala.",
    category: "Diversão",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m55",
    title: "Guerra de travesseiro",
    description: "Comece uma guerra de travesseiros rápida e divertida para rir juntos.",
    category: "Diversão",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m56",
    title: "Curiosidades bizzaras",
    description: "Leiam curiosidades bizarras e fatos estranhos na internet juntos.",
    category: "Diversão",
    xp: 90,
    coins: 18,
    difficulty: "Fácil"
  },
  {
    id: "m57",
    title: "Acampar na sala",
    description: "Montem colchões e cobertores na sala e passem a noite dormindo fora do quarto.",
    category: "Diversão",
    xp: 220,
    coins: 45,
    difficulty: "Médio"
  },
  {
    id: "m58",
    title: "Teste cego de sabores",
    description: "Com olhos vendados, tente adivinhar a marca ou sabor de 3 alimentos diferentes servidos pelo outro.",
    category: "Diversão",
    xp: 160,
    coins: 32,
    difficulty: "Médio"
  },
  {
    id: "m59",
    title: "Corrida na chuva",
    description: "Saiam na calçada ou quintal durante uma chuva leve apenas para correrem de mãos dadas.",
    category: "Diversão",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m60",
    title: "História em quadrinhos",
    description: "Desenhem juntos em uma folha uma historinha em quadrinhos de 4 quadros sobre o casal.",
    category: "Diversão",
    xp: 170,
    coins: 34,
    difficulty: "Médio"
  },
  {
    id: "m61",
    title: "Responder perguntas íntimas",
    description: "Respondam a 5 perguntas do jogo das '36 perguntas para se apaixonar' hoje.",
    category: "Conexão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m62",
    title: "Segredo de infância",
    description: "Conte uma travessura ou segredo engraçado da sua infância que o outro não sabe.",
    category: "Conexão",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m63",
    title: "Olhar as estrelas",
    description: "Fiquem 10 minutos na varanda ou quintal observando a lua ou estrelas abraçados.",
    category: "Conexão",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m64",
    title: "Três gratidões sinceras",
    description: "Fale para o outro três atitudes específicas dele pelas quais você é muito grato.",
    category: "Conexão",
    xp: 120,
    coins: 25,
    difficulty: "Fácil"
  },
  {
    id: "m65",
    title: "Pôr do sol em silêncio",
    description: "Assistam ao pôr do sol juntos em silêncio absoluto hoje.",
    category: "Conexão",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m66",
    title: "Primeira impressão",
    description: "Lembrem-se e contem a primeira impressão exata que cada um teve ao ver o outro pela primeira vez.",
    category: "Conexão",
    xp: 130,
    coins: 26,
    difficulty: "Fácil"
  },
  {
    id: "m67",
    title: "Conversa sobre medos",
    description: "Conversem sobre seus maiores medos atuais e como vocês ajudam um ao outro a encará-los.",
    category: "Conexão",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m68",
    title: "Metas de 5 anos",
    description: "Escrevam juntos em uma folha 5 grandes metas que desejam alcançar nos próximos 5 anos.",
    category: "Conexão",
    xp: 200,
    coins: 40,
    difficulty: "Médio"
  },
  {
    id: "m69",
    title: "Feedback de qualidades",
    description: "Elogie uma atitude positiva que o parceiro tomou recentemente e que fez você admirá-lo.",
    category: "Conexão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m70",
    title: "Cafuné com sons de chuva",
    description: "Coloque sons de chuva para tocar e dê um cafuné demorado no parceiro em silêncio.",
    category: "Conexão",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m71",
    title: "Álbum antigo de infância",
    description: "Abram fotos antigas de bebês ou crianças de cada um e deem risada das histórias.",
    category: "Conexão",
    xp: 140,
    coins: 28,
    difficulty: "Fácil"
  },
  {
    id: "m72",
    title: "Ler para o outro",
    description: "Leia uma página ou capítulo de um livro em voz alta para o seu parceiro antes de dormir.",
    category: "Conexão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m73",
    title: "Check-in emocional",
    description: "Sentem-se e perguntem de coração aberto como o outro tem se sentido com a rotina e o trabalho.",
    category: "Conexão",
    xp: 150,
    coins: 30,
    difficulty: "Médio"
  },
  {
    id: "m74",
    title: "Lembrar do primeiro beijo",
    description: "Recontem detalhadamente e na perspectiva de cada um como foi o dia do primeiro beijo.",
    category: "Conexão",
    xp: 130,
    coins: 26,
    difficulty: "Fácil"
  },
  {
    id: "m75",
    title: "Admiração de personalidade",
    description: "Elogie um traço específico da personalidade ou inteligência do outro que te encanta.",
    category: "Conexão",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m76",
    title: "Planejar viagem ideal",
    description: "Planejem o roteiro completo de hotéis, locais e passeios da próxima viagem dos sonhos.",
    category: "Conexão",
    xp: 180,
    coins: 36,
    difficulty: "Médio"
  },
  {
    id: "m77",
    title: "Bilhete de inspiração",
    description: "Escreva em um papel 3 qualidades do parceiro que te fazem querer ser alguém melhor.",
    category: "Conexão",
    xp: 130,
    coins: 26,
    difficulty: "Fácil"
  },
  {
    id: "m78",
    title: "Meditar juntos",
    description: "Meditem sentados frente a frente por 5 minutos respirando no mesmo compasso.",
    category: "Conexão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m79",
    title: "Conversar sobre o futuro",
    description: "Compartilhem visões de como imaginam a vida de vocês quando estiverem bem velhinhos.",
    category: "Conexão",
    xp: 150,
    coins: 30,
    difficulty: "Médio"
  },
  {
    id: "m80",
    title: "Massagem nas mãos conversando",
    description: "Faça carinho e massageie a mão do seu amor enquanto conversam sobre o dia.",
    category: "Conexão",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m81",
    title: "Piquenique no parque",
    description: "Arrume uma cesta com lanches e façam um piquenique romântico no parque no fim de semana.",
    category: "Date",
    xp: 350,
    coins: 70,
    difficulty: "Médio"
  },
  {
    id: "m82",
    title: "Sorveteria nova",
    description: "Vão juntos provar sorvetes ou sobremesas em uma sorveteria artesanal que nunca visitaram.",
    category: "Date",
    xp: 200,
    coins: 40,
    difficulty: "Fácil"
  },
  {
    id: "m83",
    title: "Cafeteria charmosa",
    description: "Façam um date de café da tarde em um local bonito e aconchegante da cidade.",
    category: "Date",
    xp: 220,
    coins: 44,
    difficulty: "Fácil"
  },
  {
    id: "m84",
    title: "Cinema premium",
    description: "Vão assistir a um filme em cartaz no cinema que ambos queiram ver há tempos.",
    category: "Date",
    xp: 250,
    coins: 50,
    difficulty: "Fácil"
  },
  {
    id: "m85",
    title: "Date cultural",
    description: "Visitem juntos um museu local, galeria de arte, teatro ou feira de artesanato.",
    category: "Date",
    xp: 300,
    coins: 60,
    difficulty: "Médio"
  },
  {
    id: "m86",
    title: "Date culinária estrangeira",
    description: "Comam em um restaurante de especialidade estrangeira (ex: indiana, tailandesa, mexicana) que nunca provaram.",
    category: "Date",
    xp: 350,
    coins: 70,
    difficulty: "Médio"
  },
  {
    id: "m87",
    title: "Caminhar na trilha",
    description: "Façam um passeio ao ar livre realizando uma trilha leve cercada de árvores.",
    category: "Date",
    xp: 400,
    coins: 80,
    difficulty: "Médio"
  },
  {
    id: "m88",
    title: "Date na livraria",
    description: "Passeiem em uma livraria grande, escolham livros interessantes e tomem um café por lá.",
    category: "Date",
    xp: 200,
    coins: 40,
    difficulty: "Fácil"
  },
  {
    id: "m89",
    title: "Comprar ingredientes luxuosos",
    description: "Vão ao mercado comprar ingredientes especiais e refinados para cozinharem um super jantar.",
    category: "Date",
    xp: 250,
    coins: 50,
    difficulty: "Médio"
  },
  {
    id: "m90",
    title: "Date de esportes",
    description: "Andem de bicicleta, patins ou corram no parque juntos hoje.",
    category: "Date",
    xp: 250,
    coins: 50,
    difficulty: "Fácil"
  },
  {
    id: "m91",
    title: "Boliche ou fliperama",
    description: "Vão jogar boliche ou jogar jogos clássicos em um fliperama valendo sorvete.",
    category: "Date",
    xp: 300,
    coins: 60,
    difficulty: "Médio"
  },
  {
    id: "m92",
    title: "Date no mirante",
    description: "Visitem um local alto ou mirante na cidade de noite apenas para apreciar as luzes.",
    category: "Date",
    xp: 280,
    coins: 56,
    difficulty: "Fácil"
  },
  {
    id: "m93",
    title: "Date feira de vinis",
    description: "Passeiem por sebos, feiras de antiguidades ou lojas de discos juntos.",
    category: "Date",
    xp: 250,
    coins: 50,
    difficulty: "Fácil"
  },
  {
    id: "m94",
    title: "Fondue em casa",
    description: "Preparem um fondue de chocolate com morangos, uvas e bananas para uma noite doce.",
    category: "Date",
    xp: 280,
    coins: 56,
    difficulty: "Fácil"
  },
  {
    id: "m95",
    title: "Fotos na natureza",
    description: "Vão a um lugar bonito na hora do pôr do sol e tirem fotos lindas um do outro.",
    category: "Date",
    xp: 280,
    coins: 56,
    difficulty: "Fácil"
  },
  {
    id: "m96",
    title: "Mimo inesperado",
    description: "Dê flores, um chocolate favorito ou um cartão de surpresa sem motivo especial.",
    category: "Romântica",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m97",
    title: "Cofre de razões",
    description: "Escreva em pequenos pedaços de papel 10 razões pelas quais você ama o parceiro e coloque em um potinho.",
    category: "Romântica",
    xp: 250,
    coins: 50,
    difficulty: "Médio"
  },
  {
    id: "m98",
    title: "Dançar na sala lento",
    description: "Coloque uma música lenta e dancem abraçados na sala sem calçados.",
    category: "Romântica",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m99",
    title: "Declaração de WhatsApp gigante",
    description: "Envie um texto caprichado detalhando a importância do seu parceiro no seu dia a dia.",
    category: "Romântica",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m100",
    title: "Bilhete no para-brisa",
    description: "Deixe um pequeno bilhete com declaração escondido no carro ou na carteira do parceiro.",
    category: "Romântica",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m101",
    title: "Jantar à luz de velas",
    description: "Preparem a mesa com velas acesas e apaguem as luzes para o jantar de hoje.",
    category: "Romântica",
    xp: 250,
    coins: 50,
    difficulty: "Médio"
  },
  {
    id: "m102",
    title: "Recriar primeiro date",
    description: "Recrie em detalhes o cardápio, a conversa ou o estilo do primeiro encontro oficial de vocês.",
    category: "Romântica",
    xp: 350,
    coins: 70,
    difficulty: "Difícil"
  },
  {
    id: "m103",
    title: "Presente feito à mão",
    description: "Faça um presente com suas próprias mãos (desenho, artesanato ou carta bordada).",
    category: "Romântica",
    xp: 250,
    coins: 50,
    difficulty: "Médio"
  },
  {
    id: "m104",
    title: "Entrega surpresa no trabalho",
    description: "Surpreenda seu amor levando um lanche, café ou doce no local de trabalho ou estudo.",
    category: "Romântica",
    xp: 220,
    coins: 44,
    difficulty: "Fácil"
  },
  {
    id: "m105",
    title: "Noite de poesias",
    description: "Leiam poemas românticos ou passagens de livros de amor juntos antes de dormir.",
    category: "Romântica",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m106",
    title: "Romance clássico coberta",
    description: "Assistam a um filme clássico de romance debaixo de cobertas quentes com chocolate quente.",
    category: "Romântica",
    xp: 160,
    coins: 32,
    difficulty: "Fácil"
  },
  {
    id: "m107",
    title: "Rastro de bilhetes",
    description: "Deixe 3 bilhetinhos de carinho escondidos pela casa para o parceiro encontrar ao longo do dia.",
    category: "Romântica",
    xp: 140,
    coins: 28,
    difficulty: "Fácil"
  },
  {
    id: "m108",
    title: "Sussurrar ao ouvido",
    description: "Sussurre uma frase sincera de amor bem baixinho ao pé do ouvido do parceiro hoje.",
    category: "Romântica",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m109",
    title: "Comemorar data do namoro",
    description: "Lembrem de uma data especial de vocês e comemorem com um pequeno brinde ou jantar caprichado.",
    category: "Romântica",
    xp: 300,
    coins: 60,
    difficulty: "Médio"
  },
  {
    id: "m110",
    title: "Ensaio de casal caseiro",
    description: "Separem roupas legais e tirem fotos posadas fofas de casal em casa.",
    category: "Romântica",
    xp: 200,
    coins: 40,
    difficulty: "Médio"
  },
  {
    id: "m111",
    title: "Strip poker ou blackjack",
    description: "Joguem strip poker ou strip blackjack em casa com baralho valendo roupas.",
    category: "Ousada",
    xp: 350,
    coins: 70,
    difficulty: "Difícil"
  },
  {
    id: "m112",
    title: "Banho a dois sensual",
    description: "Tomem um banho relaxante e sensual de chuveiro ou banheira juntos.",
    category: "Ousada",
    xp: 300,
    coins: 60,
    difficulty: "Médio"
  },
  {
    id: "m113",
    title: "Mensagem provocativa",
    description: "Mande uma foto sensual ou mensagem revelando um fetiche ousado no meio do dia.",
    category: "Ousada",
    xp: 200,
    coins: 40,
    difficulty: "Fácil"
  },
  {
    id: "m114",
    title: "Massagem com vela quente",
    description: "Faça uma massagem nas costas do seu amor usando vela corporal aromática aquecida.",
    category: "Ousada",
    xp: 350,
    coins: 70,
    difficulty: "Médio"
  },
  {
    id: "m115",
    title: "Surpresa com lingerie nova",
    description: "Vista uma lingerie ou cueca nova especial para surpreender o parceiro à noite.",
    category: "Ousada",
    xp: 300,
    coins: 60,
    difficulty: "Médio"
  },
  {
    id: "m116",
    title: "Massagem tântrica",
    description: "Realize uma massagem tântrica guiada usando óleos e toques suaves no parceiro.",
    category: "Ousada",
    xp: 400,
    coins: 80,
    difficulty: "Médio"
  },
  {
    id: "m117",
    title: "Dormir sem roupas conchinha",
    description: "Passem a noite dormindo de conchinha totalmente sem roupas hoje.",
    category: "Ousada",
    xp: 250,
    coins: 50,
    difficulty: "Fácil"
  },
  {
    id: "m118",
    title: "Perguntas íntimas na cama",
    description: "Façam um jogo de verdade ou desafio íntimo e quente na cama.",
    category: "Ousada",
    xp: 300,
    coins: 60,
    difficulty: "Médio"
  },
  {
    id: "m119",
    title: "Realizar fetiche leve",
    description: "Realizem juntos um fetiche leve ou roleplay erótico planejado em comum acordo.",
    category: "Ousada",
    xp: 500,
    coins: 100,
    difficulty: "Difícil"
  },
  {
    id: "m120",
    title: "Carinho com olhos vendados",
    description: "Vende o parceiro e passe óleos perfumados fazendo carinho suave usando apenas as pontas dos dedos.",
    category: "Ousada",
    xp: 300,
    coins: 60,
    difficulty: "Médio"
  },
  {
    id: "m121",
    title: "Pentear o cabelo",
    description: "Penteie ou escove o cabelo do seu amor de forma carinhosa e suave.",
    category: "Carinho",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m122",
    title: "Carinho nas orelhas",
    description: "Faça carinho nas orelhas e no lóbulo da orelha do outro para ajudar a relaxar.",
    category: "Carinho",
    xp: 90,
    coins: 18,
    difficulty: "Fácil"
  },
  {
    id: "m123",
    title: "Descascar sementes",
    description: "Descasque todas as sementes ou frutos secos para o outro comer hoje.",
    category: "Carinho",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m124",
    title: "Toalha aquecida",
    description: "Leve uma toalha aquecida no secador para o outro ao sair do banho frio ou em dia de chuva.",
    category: "Carinho",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m125",
    title: "Beijo na bochecha frequente",
    description: "Dê um beijo estalado na bochecha do parceiro(a) a cada 2 horas ao longo de hoje.",
    category: "Carinho",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m126",
    title: "Cafuné no estudo",
    description: "Faça cafuné enquanto o outro está concentrado trabalhando ou estudando hoje.",
    category: "Carinho",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m127",
    title: "Skincare a dois",
    description: "Ajudem-se a passar hidratante facial ou façam uma rotina de skincare simples juntos.",
    category: "Carinho",
    xp: 130,
    coins: 26,
    difficulty: "Fácil"
  },
  {
    id: "m128",
    title: "Compressa nos ombros",
    description: "Faça uma compressa morna e massageie os ombros do parceiro para aliviar a tensão.",
    category: "Carinho",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m129",
    title: "Almoço delivery surpresa",
    description: "Envie um almoço surpresa via delivery no local de trabalho do parceiro.",
    category: "Carinho",
    xp: 180,
    coins: 35,
    difficulty: "Médio"
  },
  {
    id: "m130",
    title: "Flores do caminho",
    description: "Traga flores colhidas no caminho ou um raminho de folhas fofo para o parceiro hoje.",
    category: "Carinho",
    xp: 90,
    coins: 18,
    difficulty: "Fácil"
  },
  {
    id: "m131",
    title: "Mão no bolso no frio",
    description: "Segurem a mão um do outro dentro do bolso do casaco enquanto caminham juntos.",
    category: "Carinho",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m132",
    title: "Organizar mesa de cabeceira",
    description: "Limpe e organize a mesa de trabalho ou cabeceira do parceiro como surpresa.",
    category: "Carinho",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m133",
    title: "Massagem na panturrilha",
    description: "Dê uma massagem relaxante na panturrilha do parceiro após ele(a) passar muito tempo de pé.",
    category: "Carinho",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m134",
    title: "Lembrar de beber água",
    description: "Lembre o parceiro de beber água de hora em hora e traga copos frescos ao longo do dia.",
    category: "Carinho",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m135",
    title: "Áudio 'cuidar de você'",
    description: "Envie um áudio carinhoso dizendo: 'Quero cuidar de você quando você chegar em casa'.",
    category: "Carinho",
    xp: 90,
    coins: 18,
    difficulty: "Fácil"
  },
  {
    id: "m136",
    title: "Salada de frutas fresca",
    description: "Prepare uma salada de frutas colorida e sirva como lanche da tarde hoje.",
    category: "Carinho",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m137",
    title: "Melhor pedaço da comida",
    description: "Ofereça espontaneamente o melhor ou último pedaço da sobremesa ou refeição para seu parceiro.",
    category: "Carinho",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m138",
    title: "Chinelo na porta",
    description: "Deixe os sapatos ou chinelos do parceiro alinhados ao lado da cama ou porta do quarto.",
    category: "Carinho",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m139",
    title: "Carinho facial para sono",
    description: "Faça carinho suave na testa, sobrancelhas e rosto do parceiro para ele pegar no sono.",
    category: "Carinho",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m140",
    title: "Abraço por trás na cozinha",
    description: "Dê um abraço apertado por trás no parceiro enquanto ele estiver ocupado na cozinha.",
    category: "Carinho",
    xp: 90,
    coins: 18,
    difficulty: "Fácil"
  },
  {
    id: "m141",
    title: "Dublar filme juntos",
    description: "Tentem dublar um clipe ou filme clássico juntos improvisando vozes engraçadas no mute.",
    category: "Diversão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m142",
    title: "Roupas trocadas",
    description: "Façam uma sessão de fotos vestindo roupas misturadas e extravagantes um do outro.",
    category: "Diversão",
    xp: 180,
    coins: 36,
    difficulty: "Médio"
  },
  {
    id: "m143",
    title: "Desenhar com mão esquerda",
    description: "Tentem desenhar o rosto do outro no papel usando apenas a mão não dominante.",
    category: "Diversão",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m144",
    title: "Duas verdades, uma mentira",
    description: "Joguem rodadas de 'Duas verdades e uma mentira' valendo 1 massagem.",
    category: "Diversão",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m145",
    title: "Aperto de mão secreto",
    description: "Criem e pratiquem um aperto de mão secreto de casal com pelo menos 5 movimentos.",
    category: "Diversão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m146",
    title: "Criticar filme brega",
    description: "Assistam a um filme ruim ou exagerado na TV apenas para ficarem comentando e rindo juntos.",
    category: "Diversão",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m147",
    title: "Equilibrar colher no nariz",
    description: "Tentem equilibrar uma colher no nariz juntos na cozinha pelo maior tempo possível.",
    category: "Diversão",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m148",
    title: "Quiz do relacionamento caseiro",
    description: "Criem um questionário sobre histórias e gostos de vocês e vejam quem acerta mais.",
    category: "Diversão",
    xp: 160,
    coins: 32,
    difficulty: "Médio"
  },
  {
    id: "m149",
    title: "Mímica de lanterna",
    description: "Joguem mímica rápida com as luzes apagadas, iluminando o corpo apenas com lanterna.",
    category: "Diversão",
    xp: 130,
    coins: 26,
    difficulty: "Fácil"
  },
  {
    id: "m150",
    title: "Coreografias dos anos 2000",
    description: "Coloquem clipes marcantes dos anos 2000 na TV e tentem reproduzir as coreografias na sala.",
    category: "Diversão",
    xp: 140,
    coins: 28,
    difficulty: "Fácil"
  },
  {
    id: "m151",
    title: "Adedonha no papel",
    description: "Joguem Stop/Adedonha tradicional com papel e caneta hoje valendo cafuné.",
    category: "Diversão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m152",
    title: "Quebra-cabeça com cronômetro",
    description: "Tentem montar um quebra-cabeça pequeno juntos com tempo limite de 15 minutos.",
    category: "Diversão",
    xp: 180,
    coins: 36,
    difficulty: "Médio"
  },
  {
    id: "m153",
    title: "Gravar vídeo culinário fake",
    description: "Gravem no celular um vídeo curto engraçado ensinando uma receita de forma teatral.",
    category: "Diversão",
    xp: 180,
    coins: 36,
    difficulty: "Médio"
  },
  {
    id: "m154",
    title: "O pior hit do momento",
    description: "Procurem o clipe musical com mais dislikes ou críticas do ano e deem risada juntos.",
    category: "Diversão",
    xp: 90,
    coins: 18,
    difficulty: "Fácil"
  },
  {
    id: "m155",
    title: "Adivinhar intro musical",
    description: "Com olhos vendados, tente adivinhar a música ouvindo apenas os primeiros 3 segundos de áudio.",
    category: "Diversão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m156",
    title: "Origami de papel",
    description: "Façam dobraduras de papel seguindo tutoriais no YouTube juntos na mesa.",
    category: "Diversão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m157",
    title: "Verdade ou desafio bizarro",
    description: "Joguem verdade ou desafio focando em histórias constrangedoras de escola e infância.",
    category: "Diversão",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m158",
    title: "Castelo de cartas",
    description: "Tentem erguer um castelo de cartas com um baralho na mesa da cozinha sem derrubar.",
    category: "Diversão",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m159",
    title: "Apelido bobo provisório",
    description: "Criem um apelido engraçado um para o outro e dêm risada usando ele o dia inteiro.",
    category: "Diversão",
    xp: 80,
    coins: 15,
    difficulty: "Fácil"
  },
  {
    id: "m160",
    title: "Alongamento na sala",
    description: "Façam uma rotina de 10 minutos de alongamento ou yoga juntos na sala.",
    category: "Diversão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m161",
    title: "Superpoder ideal",
    description: "Fiquem 15 minutos conversando sobre qual seria a superpotência perfeita de cada um.",
    category: "Conexão",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m162",
    title: "Mania secreta",
    description: "Revele uma mania esquisita ou hábito engraçado que você tem quando está sozinho em casa.",
    category: "Conexão",
    xp: 90,
    coins: 18,
    difficulty: "Fácil"
  },
  {
    id: "m163",
    title: "Reviver um dia",
    description: "Respondam à pergunta: 'Se você pudesse reviver um único dia da nossa história, qual seria?'.",
    category: "Conexão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m164",
    title: "Memória de férias",
    description: "Compartilhem a sua melhor lembrança de viagem ou férias de quando eram crianças.",
    category: "Conexão",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m165",
    title: "Falar outro idioma",
    description: "Tentem conversar por 15 minutos inteiramente em inglês ou espanhol de brincadeira hoje.",
    category: "Conexão",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m166",
    title: "5 aprendizados juntos",
    description: "Escrevam juntos uma lista de 5 coisas novas que querem aprender ou praticar no próximo ano.",
    category: "Conexão",
    xp: 150,
    coins: 30,
    difficulty: "Médio"
  },
  {
    id: "m167",
    title: "Admirar casais idosos",
    description: "Conversem sobre o que vocês acham mais bonito e inspirador nos casais idosos da família.",
    category: "Conexão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m168",
    title: "Três adjetivos profundos",
    description: "Descreva seu parceiro usando 3 adjetivos profundos e explique os motivos da escolha.",
    category: "Conexão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m169",
    title: "Reações de dias ruins",
    description: "Explique como você costuma agir em dias de estresse e qual a melhor forma de o parceiro ajudar.",
    category: "Conexão",
    xp: 150,
    coins: 30,
    difficulty: "Médio"
  },
  {
    id: "m170",
    title: "Mídia transformadora",
    description: "Compartilhe detalhes sobre um livro, filme ou música específica que mudou sua perspectiva de vida.",
    category: "Conexão",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m171",
    title: "Momento da paixão",
    description: "Recontem detalhadamente em que momento ou dia exato vocês perceberam que estavam apaixonados.",
    category: "Conexão",
    xp: 130,
    coins: 26,
    difficulty: "Fácil"
  },
  {
    id: "m172",
    title: "Apoiar hobbies",
    description: "Conversem sobre os hobbies individuais de cada um e pensem em formas de dar suporte a eles.",
    category: "Conexão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m173",
    title: "Sentir-se seguro",
    description: "Fale com sinceridade para o parceiro: 'O que eu faço que mais te faz se sentir seguro e amado?'.",
    category: "Conexão",
    xp: 140,
    coins: 28,
    difficulty: "Fácil"
  },
  {
    id: "m174",
    title: "Viagem curta de fim de semana",
    description: "Planejem uma rota de carro de 2 dias por uma cidade vizinha para fazerem nas próximas semanas.",
    category: "Conexão",
    xp: 130,
    coins: 26,
    difficulty: "Fácil"
  },
  {
    id: "m175",
    title: "Três conquistas orgulhosas",
    description: "Fale sobre 3 conquistas na sua vida profissional ou pessoal das quais você tem muito orgulho.",
    category: "Conexão",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m176",
    title: "Meditar de mãos dadas",
    description: "Fiquem 5 minutos de mãos dadas concentrando-se apenas na pulsação e respiração um do outro.",
    category: "Conexão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m177",
    title: "Jantar com figura histórica",
    description: "Conversem sobre qual figura histórica viva ou morta vocês convidariam para jantar na casa de vocês.",
    category: "Conexão",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m178",
    title: "A casa ideal",
    description: "Planejem mentalmente e discutam os detalhes arquitetônicos e decorativos da casa ideal de vocês.",
    category: "Conexão",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m179",
    title: "Lembrança pré-namoro",
    description: "Compartilhe a lembrança mais antiga que você tem do parceiro de antes de iniciarem o namoro.",
    category: "Conexão",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m180",
    title: "Reconhecimento de pele",
    description: "De olhos fechados, passe a mão no rosto do outro tentando reconhecer detalhes da textura.",
    category: "Conexão",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m181",
    title: "Date de boliche shopping",
    description: "Vão juntos jogar boliche no shopping, apostando quem paga a sobremesa.",
    category: "Date",
    xp: 250,
    coins: 50,
    difficulty: "Médio"
  },
  {
    id: "m182",
    title: "Café da manhã de padaria chique",
    description: "Acordem cedo e vão tomar um café completo em uma padaria gourmet ou hotel charmoso.",
    category: "Date",
    xp: 200,
    coins: 40,
    difficulty: "Fácil"
  },
  {
    id: "m183",
    title: "Show de comédia ao vivo",
    description: "Comprem ingressos e vão assistir a um show de comédia stand-up juntos na cidade.",
    category: "Date",
    xp: 300,
    coins: 60,
    difficulty: "Médio"
  },
  {
    id: "m184",
    title: "Date no quintal",
    description: "Arrumem cobertores, almofadas e petiscos no quintal ou varanda para jantarem olhando o céu.",
    category: "Date",
    xp: 180,
    coins: 36,
    difficulty: "Fácil"
  },
  {
    id: "m185",
    title: "Date de açaí/crepe",
    description: "Saiam ao entardecer para caminhar na praça e tomar açaí ou comer um crepe juntos.",
    category: "Date",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m186",
    title: "Date na biblioteca municipal",
    description: "Passem a tarde explorando a biblioteca ou feira de livros de rua de forma tranquila.",
    category: "Date",
    xp: 180,
    coins: 36,
    difficulty: "Fácil"
  },
  {
    id: "m187",
    title: "Date de massa italiana",
    description: "Preparem do zero (inclusive a massa se conseguirem) uma receita italiana típica hoje.",
    category: "Date",
    xp: 220,
    coins: 44,
    difficulty: "Médio"
  },
  {
    id: "m188",
    title: "Escolher look para o outro",
    description: "Vão ao shopping e cada um deve escolher um look completo para o parceiro provar no provador.",
    category: "Date",
    xp: 200,
    coins: 40,
    difficulty: "Fácil"
  },
  {
    id: "m189",
    title: "Kart ou simulador",
    description: "Vão correr de kart juntos ou jogar em simuladores de corrida pesados.",
    category: "Date",
    xp: 300,
    coins: 60,
    difficulty: "Médio"
  },
  {
    id: "m190",
    title: "Nadar no clube ou praia",
    description: "Dediquem a tarde de sol para irem nadar e deitar na areia ou gramado.",
    category: "Date",
    xp: 280,
    coins: 56,
    difficulty: "Médio"
  },
  {
    id: "m191",
    title: "Cerveja no pôr do sol",
    description: "Vão a um mirante ou parque assistir ao pôr do sol tomando cerveja artesanal ou vinho.",
    category: "Date",
    xp: 250,
    coins: 50,
    difficulty: "Fácil"
  },
  {
    id: "m192",
    title: "Clássico do cinema na TV",
    description: "Escolham um clássico lendário do cinema e assistam abraçados comendo pipoca.",
    category: "Date",
    xp: 160,
    coins: 32,
    difficulty: "Fácil"
  },
  {
    id: "m193",
    title: "Date fondue salgado",
    description: "Preparem um fondue salgado com queijos derretidos, pães, batatas e frios na sala.",
    category: "Date",
    xp: 250,
    coins: 50,
    difficulty: "Médio"
  },
  {
    id: "m194",
    title: "Ensaio fotográfico turístico",
    description: "Passeiem pelos pontos turísticos locais tirando fotos divertidas com celular de vocês.",
    category: "Date",
    xp: 220,
    coins: 44,
    difficulty: "Fácil"
  },
  {
    id: "m195",
    title: "Date rodízio de pizza",
    description: "Vão jantar juntos em uma pizzaria tradicional da cidade hoje.",
    category: "Date",
    xp: 200,
    coins: 40,
    difficulty: "Fácil"
  },
  {
    id: "m196",
    title: "Papel de parede combinado",
    description: "Definam hoje uma foto romântica de vocês como papel de parede da tela de bloqueio de ambos.",
    category: "Romântica",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m197",
    title: "Flor de calçada",
    description: "Colha uma flor bonita na calçada ou jardim e entregue junto com um bilhete de manhã.",
    category: "Romântica",
    xp: 90,
    coins: 18,
    difficulty: "Fácil"
  },
  {
    id: "m198",
    title: "Abraço giratório",
    description: "Coloquem uma música lenta e se abracem girando devagar no meio da sala de estar.",
    category: "Romântica",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m199",
    title: "Poema engraçado",
    description: "Escreva e recite para o parceiro uma poesia fofa ou rima boba dedicada a ele(a).",
    category: "Romântica",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m200",
    title: "Bilhete no espelho retrovisor",
    description: "Deixe um pequeno post-it romântico colado no retrovisor do carro ou painel da moto do outro.",
    category: "Romântica",
    xp: 100,
    coins: 20,
    difficulty: "Fácil"
  },
  {
    id: "m201",
    title: "Servir chocolate na boca",
    description: "Sirva morangos ou uvas com cobertura de chocolate na boca do seu amor hoje.",
    category: "Romântica",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m202",
    title: "Escrever na comida",
    description: "Escreva 'te amo' ou faça um coração na refeição que servir (usando molho, ketchup ou tempero).",
    category: "Romântica",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m203",
    title: "Chaveiro combinado",
    description: "Compre chaveiros que se encaixam ou acessório simbólico simples para usarem nas chaves ou mochilas.",
    category: "Romântica",
    xp: 150,
    coins: 30,
    difficulty: "Fácil"
  },
  {
    id: "m204",
    title: "Reserva de local marcante",
    description: "Reserve uma mesa no restaurante ou local onde vocês tiveram um momento de namoro marcante.",
    category: "Romântica",
    xp: 250,
    coins: 50,
    difficulty: "Médio"
  },
  {
    id: "m205",
    title: "Recitar letra de música",
    description: "Grave e mande um áudio recitando com tom romântico a letra da música favorita de vocês.",
    category: "Romântica",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m206",
    title: "Pôr do sol sob a manta",
    description: "Assistam ao pôr do sol ou céu noturno cobertos com uma manta quentinha.",
    category: "Romântica",
    xp: 180,
    coins: 36,
    difficulty: "Fácil"
  },
  {
    id: "m207",
    title: "Bilhete no bolso da calça",
    description: "Esconda um bilhetinho romântico secreto no bolso da calça ou casaco que o outro vai vestir hoje.",
    category: "Romântica",
    xp: 110,
    coins: 22,
    difficulty: "Fácil"
  },
  {
    id: "m208",
    title: "Comentário apaixonado público",
    description: "Comente uma declaração sincera e elogio na foto mais recente do parceiro nas redes sociais.",
    category: "Romântica",
    xp: 120,
    coins: 24,
    difficulty: "Fácil"
  },
  {
    id: "m209",
    title: "Noite de velas e incenso",
    description: "Organizem o quarto com velas acesas, incenso e luz baixa para deitarem e conversarem.",
    category: "Romântica",
    xp: 250,
    coins: 50,
    difficulty: "Médio"
  },
  {
    id: "m210",
    title: "Quadro de foto revelada",
    description: "Mande revelar uma foto marcante de vocês dois e coloque em um porta-retratos na casa.",
    category: "Romântica",
    xp: 220,
    coins: 44,
    difficulty: "Médio"
  },
  {
    id: "m211",
    title: "Mensagem ousada programada",
    description: "Mande uma mensagem provocativa com segundas intenções para o outro ver durante o trabalho.",
    category: "Ousada",
    xp: 180,
    coins: 36,
    difficulty: "Fácil"
  },
  {
    id: "m212",
    title: "Sensualidade vendada de 15 min",
    description: "Faça carícias calmas e beijos sensuais no parceiro vendado por 15 minutos sem avançar.",
    category: "Ousada",
    xp: 300,
    coins: 60,
    difficulty: "Médio"
  },
  {
    id: "m213",
    title: "Escolher brinquedo online",
    description: "Naveguem por um sex shop online e comprem juntos um óleo de massagem ou acessório novo.",
    category: "Ousada",
    xp: 250,
    coins: 50,
    difficulty: "Médio"
  },
  {
    id: "m214",
    title: "Massagem com as unhas",
    description: "Faça uma massagem suave nas costas e braços usando apenas as unhas e pontas dos dedos.",
    category: "Ousada",
    xp: 280,
    coins: 56,
    difficulty: "Fácil"
  },
  {
    id: "m215",
    title: "Desfile de looks íntimos",
    description: "Experimentem e façam um pequeno desfile de looks picantes um para o outro provar.",
    category: "Ousada",
    xp: 250,
    coins: 50,
    difficulty: "Fácil"
  },
  {
    id: "m216",
    title: "Massagem tântrica com luz vermelha",
    description: "Pratiquem massagem tântrica guiada usando iluminação vermelha ou neon no quarto.",
    category: "Ousada",
    xp: 350,
    coins: 70,
    difficulty: "Médio"
  },
  {
    id: "m217",
    title: "Jogo de beijos corporais",
    description: "Dê beijos quentes em 10 partes diferentes do corpo do parceiro, evitando os lábios.",
    category: "Ousada",
    xp: 220,
    coins: 44,
    difficulty: "Fácil"
  },
  {
    id: "m218",
    title: "Carícias demoradas no sofá",
    description: "Fiquem se acariciando e beijando no sofá de forma intensa por 20 minutos antes de irem pro quarto.",
    category: "Ousada",
    xp: 200,
    coins: 40,
    difficulty: "Fácil"
  },
  {
    id: "m219",
    title: "Filme sensual coberta",
    description: "Assistam a um filme erótico ou sensual clássico juntos debaixo do cobertor.",
    category: "Ousada",
    xp: 220,
    coins: 44,
    difficulty: "Fácil"
  },
  {
    id: "m220",
    title: "Sensações quentes e frias",
    description: "Use gelo ou óleos com temperatura modificada para massagear e acariciar a pele do parceiro.",
    category: "Ousada",
    xp: 300,
    coins: 60,
    difficulty: "Médio"
  }
];

export const DAILY_CHALLENGES = [
  { title: "Deixe um bilhetinho!", description: "Escreva um post-it carinhoso e esconda nas coisas do seu amor hoje." },
  { title: "Elogio Surpresa", description: "Envie uma mensagem ou áudio elogiando o seu amor no meio do dia sem motivo algum." },
  { title: "Café ou Chá", description: "Prepare a bebida favorita do seu amor (café, chá, suco) e entregue com um abraço carinhoso." },
  { title: "Massagem rápida", description: "Faça uma massagem de 5 minutos nos ombros ou pescoço do seu amor para ajudá-lo a relaxar." },
  { title: "Olhar nos olhos", description: "Olhe nos olhos do seu parceiro por 1 minuto seguido em silêncio hoje." },
  { title: "Sua música favorita", description: "Envie para o seu amor uma música que te faz lembrar dele(a) hoje." },
  { title: "Abraço demorado", description: "Dê um abraço bem apertado no seu amor de pelo menos 30 segundos hoje." },
  { title: "Lembrancinha doce", description: "Surpreenda seu amor com um doce ou chocolate que ele goste ao longo do dia." },
  { title: "Preparar a mesa", description: "Arrume a mesa de jantar de forma especial, com um bilhete ou vela, mesmo que seja para pizza." },
  { title: "Sorriso garantido", description: "Faça cócegas ou dê um susto de brincadeira no seu amor para arrancar uma boa risada." }
];
