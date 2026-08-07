"use client";

import { useAuth } from "@/context/AuthContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { 
  completeDailyChallengeAction, 
  registerSpinAction,
  submitMissionForApprovalAction,
  createWishAction,
  getWishesAction,
  deleteWishAction,
  markWishAsUsedAction
} from "@/app/actions/questActions";
import { 
  Gamepad2, 
  Shuffle, 
  Flame, 
  Heart, 
  Sparkles, 
  X, 
  RotateCcw, 
  Play, 
  Pause, 
  HelpCircle, 
  Swords, 
  BookOpen, 
  Trash2, 
  Plus, 
  Dices, 
  ArrowDown, 
  Disc, 
  User, 
  Lock, 
  Trophy,
  Coins,
  Gem,
  Gift,
  Crown,
  Wine
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { CoupleBoardGame } from "@/components/ui/CoupleBoardGame";

// Seeded random para garantir que ambos vejam a mesma roleta no dia
function seededRandom(seed: number) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function getDailySeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

interface PrizeItem {
  text: string;
  type: "xp" | "coins" | "prize" | "hot";
  value: number;
}

// Pools da Roleta
const LIGHT_POOL = [
  { text: "+50 XP", type: "xp", value: 50 },
  { text: "+20 Moedas", type: "coins", value: 20 },
  { text: "+100 XP", type: "xp", value: 100 },
  { text: "+50 Moedas", type: "coins", value: 50 },
  { text: "Cafuné de 10 min", type: "prize", value: 0 },
  { text: "Massagem rápida", type: "prize", value: 0 },
  { text: "Abraço de 1 min", type: "prize", value: 0 },
  { text: "Beijo de cinema", type: "prize", value: 0 },
  { text: "Café na cama amanhã", type: "prize", value: 0 },
  { text: "Escolher o lanche", type: "prize", value: 0 },
  { text: "Elogio sussurrado", type: "prize", value: 0 },
  { text: "Lavar a louça hoje", type: "prize", value: 0 },
  { text: "Preparar pipoca", type: "prize", value: 0 },
  { text: "Cupom 5 beijos", type: "prize", value: 0 },
  { text: "Massagem nos pés", type: "prize", value: 0 },
  { text: "Escolher o filme", type: "prize", value: 0 },
  { text: "Mensagem carinhosa", type: "prize", value: 0 },
  { text: "Caixa de bombom", type: "prize", value: 0 },
  { text: "Café da tarde", type: "prize", value: 0 },
  { text: "Lanche surpresa", type: "prize", value: 0 },
];

const HOT_POOL = [
  { text: "5 min chupadinha", type: "hot", value: 0 },
  { text: "Massagem sensual", type: "hot", value: 0 },
  { text: "Beijo no pescoço", type: "hot", value: 0 },
  { text: "Despir o parceiro", type: "hot", value: 0 },
  { text: "15 min preliminares", type: "hot", value: 0 },
  { text: "Escolher posição hot", type: "hot", value: 0 },
  { text: "Realizar desejo hot", type: "hot", value: 0 },
  { text: "Morder de leve", type: "hot", value: 0 },
  { text: "Sussurro no ouvido", type: "hot", value: 0 },
  { text: "Gelo no corpo", type: "hot", value: 0 },
  { text: "Retirar 1 roupa", type: "hot", value: 0 },
  { text: "Beijo grego", type: "hot", value: 0 },
  { text: "10 beijos ousados", type: "hot", value: 0 },
  { text: "Sessão de carícias", type: "hot", value: 0 },
  { text: "Beijo com mordida", type: "hot", value: 0 },
  { text: "Dominação por 5m", type: "hot", value: 0 },
  { text: "5 min de oral", type: "hot", value: 0 },
  { text: "Massagem com óleo", type: "hot", value: 0 },
  { text: "Beijo vendado", type: "hot", value: 0 },
  { text: "Fazer strip-tease", type: "hot", value: 0 },
];

function getDailyPrizes(): PrizeItem[] {
  const seed = getDailySeed();
  let s = seed;
  const selected: PrizeItem[] = [];

  const lightCopy = [...LIGHT_POOL];
  for (let i = 0; i < 4; i++) {
    const r = seededRandom(s++);
    const idx = Math.floor(r * lightCopy.length);
    selected.push(lightCopy.splice(idx, 1)[0] as PrizeItem);
  }

  const hotCopy = [...HOT_POOL];
  for (let i = 0; i < 4; i++) {
    const r = seededRandom(s++);
    const idx = Math.floor(r * hotCopy.length);
    selected.push(hotCopy.splice(idx, 1)[0] as PrizeItem);
  }

  const shuffled: PrizeItem[] = [];
  while (selected.length > 0) {
    const r = seededRandom(s++);
    const idx = Math.floor(r * selected.length);
    shuffled.push(selected.splice(idx, 1)[0]);
  }

  return shuffled;
}

// Date Generator Options
const DATE_ACTIVITIES = ["Jantar à luz de velas", "Cinema em casa", "Piquenique", "Massagem mútua", "Banho de espuma", "Noite de jogos"];
const DATE_FOODS = ["Pizza", "Sushi", "Fondue de Chocolate", "Hambúrguer Gourmet", "Massa Italiana", "Sorvete / Sobremesa"];
const DATE_LOCATIONS = ["Na sala de estar", "No quarto principal", "No quintal sob as estrelas", "No restaurante favorito", "Em um hotel / motel"];

// Dados Ousados Pools
const DICE_ACTIONS = [
  "Beije",
  "Dê um selinho em",
  "Faça carinho em",
  "Faça cafuné em",
  "Faça cócegas em",
  "Abrace",
  "Massageie",
  "Segure",
  "Cheire",
  "Faça um elogio sobre",
  "Toque delicadamente",
  "Dê um beijo demorado em",
  "Encoste sua testa em",
  "Faça um carinho por 30 segundos em",
  "Sopre levemente em",
  "Faça um coração com as mãos sobre",
  "Dê três beijos rápidos em",
  "Faça um carinho usando apenas a ponta dos dedos em",
  "Olhe para",
  "Faça um cumprimento engraçado usando",
  "Chupe (+18)",
  "Lamba (+18)",
  "Morda de leve"
];
const DICE_PARTS = [
  "Testa",
  "Bochecha",
  "Nariz",
  "Queixo",
  "Orelha",
  "Pescoço",
  "Virilha (+18)",
  "Costas",
  "Braço direito",
  "Braço esquerdo",
  "Mão",
  "Palma da mão",
  "Cintura",
  "Barriga",
  "Costela",
  "Coxa",
  "Joelho",
  "Panturrilha",
  "Tornozelo",
  "Pé",
  "Cabelo"
];

// Verdade ou Desafio Pools
const TRUTH_OR_DARE_DATA = {
  romantic: {
    truths: [
      // GOSTOS & PREFERÊNCIAS
      "Qual é minha comida favorita?",
      "Qual é minha bebida favorita?",
      "Qual é meu doce favorito?",
      "Qual é minha sobremesa favorita?",
      "Qual é minha pizza favorita?",
      "Qual é meu lanche favorito?",
      "Qual é meu restaurante favorito?",
      "Qual é meu sabor de sorvete favorito?",
      "Qual é minha fruta favorita?",
      "Qual é meu filme favorito?",
      "Qual é minha série favorita?",
      "Qual é meu desenho favorito?",
      "Qual é meu anime favorito?",
      "Qual é meu jogo favorito?",
      "Qual é meu cantor favorito?",
      "Qual é minha banda favorita?",
      "Qual é minha música favorita?",
      "Qual é minha playlist favorita?",
      "Qual é minha cor favorita?",
      "Qual é meu hobby favorito?",
      "Qual é meu esporte favorito?",
      "Qual é meu time favorito?",
      "Qual é minha estação do ano favorita?",
      "Qual é meu feriado favorito?",
      "Praia ou montanha?",
      "Café ou chá?",
      "Doce ou salgado?",
      "Cachorro ou gato?",
      "Qual é meu animal favorito?",
      "Qual é meu perfume favorito?",
      "Qual roupa eu mais gosto de usar?",
      "Qual é minha marca favorita?",
      "Qual é minha loja favorita?",
      "Qual é meu aplicativo favorito?",
      "Qual rede social eu mais uso?",
      "Qual emoji eu mais uso?",
      "Qual horário do dia eu mais gosto?",
      "O que eu gosto de fazer quando estou sozinho(a)?",
      "Como gosto de passar um domingo?",
      "Qual é minha viagem dos sonhos?",
      "Qual país eu mais quero conhecer?",
      "Qual cidade eu gostaria de morar?",
      "Qual carro eu sonho em ter?",
      "Qual é meu café da manhã perfeito?",
      "O que nunca pode faltar na geladeira?",
      "Se pudesse comer apenas uma coisa para sempre, o que seria?",
      "Qual comida eu nunca recusaria?",
      "Qual é minha bebida alcoólica favorita?",
      "Qual é meu cheiro favorito?",
      "Qual é meu maior prazer gastronômico?",

      // MEMÓRIAS DO CASAL
      "Onde foi nosso primeiro encontro?",
      "Quem tomou a iniciativa do primeiro beijo?",
      "Qual foi a primeira mensagem que trocamos?",
      "Qual foi nossa primeira foto juntos?",
      "Qual foi o primeiro presente que trocamos?",
      "Qual foi o primeiro filme que assistimos juntos?",
      "Qual foi a primeira viagem que fizemos juntos?",
      "Qual foi o restaurante do nosso primeiro encontro?",
      "O que eu estava vestindo no nosso primeiro encontro?",
      "Qual foi a primeira coisa que você reparou em mim?",
      "Qual foi nossa primeira piada interna?",
      "Qual foi o momento em que você percebeu que estava apaixonado(a)?",
      "Qual foi nosso encontro mais divertido?",
      "Qual foi o encontro mais romântico que tivemos?",
      "Qual foi o momento mais engraçado que já vivemos?",
      "Qual foi nossa maior aventura juntos?",
      "Qual foi a primeira música que marcou nosso relacionamento?",
      "Qual foi o melhor aniversário que passamos juntos?",
      "Qual foi a viagem mais inesquecível que fizemos?",
      "Qual foi nosso maior perrengue como casal?",
      "Qual foi a maior surpresa que eu já fiz para você?",
      "Qual foi a maior surpresa que você fez para mim?",
      "Qual foi a primeira vez que dissemos 'eu te amo'?",
      "Qual foi nossa melhor selfie?",
      "Qual foi nosso melhor passeio?",
      "Qual foi o momento mais emocionante da nossa história?",
      "Qual foi a maior conquista que tivemos juntos?",
      "Qual foi a melhor risada que demos juntos?",
      "Qual foi a situação mais vergonhosa que vivemos?",
      "Qual foi a conversa mais importante do nosso relacionamento?",
      "Qual momento você gostaria de viver novamente?",
      "Qual foi nossa melhor noite juntos?",
      "Qual foi o momento em que mais sentimos saudade um do outro?",
      "Qual foi o primeiro apelido carinhoso que usamos?",
      "Qual foi nossa melhor comemoração?",
      "Qual foi o melhor jantar que tivemos juntos?",
      "Qual foi a viagem que mais nos aproximou?",
      "Qual foi o momento em que mais demos risada?",
      "Qual foi o melhor feriado que passamos juntos?",
      "Qual lembrança sempre faz você sorrir?",
      "Qual foi o maior desafio que superamos juntos?",
      "Qual foi a situação mais inesperada que enfrentamos?",
      "Qual momento fez nosso relacionamento mudar para melhor?",
      "Qual foi o elogio que mais te marcou?",
      "Qual foi o momento em que você mais sentiu orgulho de mim?",
      "Qual foi a melhor notícia que recebemos juntos?",
      "Qual foi nosso melhor pôr do sol?",
      "Qual foi a foto mais bonita que tiramos juntos?",
      "Qual foi o dia mais feliz do nosso relacionamento até hoje?",
      "Se pudesse reviver apenas um dia da nossa história, qual escolheria?",

      // PERSONALIDADE & HÁBITOS
      "Qual é a minha maior qualidade?",
      "Qual é o meu maior defeito?",
      "O que mais me irrita no dia a dia?",
      "O que sempre consegue me fazer rir?",
      "Qual é o meu maior medo?",
      "Qual é a minha maior insegurança?",
      "Como eu costumo reagir quando estou bravo(a)?",
      "Como eu demonstro que estou feliz?",
      "Como eu demonstro que estou triste?",
      "Qual é a minha maior mania?",
      "Qual mania minha você acha mais engraçada?",
      "Qual hábito meu você considera mais fofo?",
      "O que eu faço quando estou ansioso(a)?",
      "O que eu faço quando estou nervoso(a)?",
      "Como eu gosto de relaxar?",
      "Como gosto de passar um dia de folga?",
      "Qual é a primeira coisa que faço quando acordo?",
      "Qual é a última coisa que faço antes de dormir?",
      "Eu sou mais organizado(a) ou bagunceiro(a)?",
      "Eu sou mais racional ou emocional?",
      "Eu sou mais tímido(a) ou extrovertido(a)?",
      "Eu prefiro planejar tudo ou improvisar?",
      "Eu gosto mais de sair ou ficar em casa?",
      "Eu costumo chegar cedo ou atrasado(a)?",
      "O que mais me motiva?",
      "Qual situação costuma me deixar estressado(a)?",
      "Qual elogio eu mais gosto de receber?",
      "O que normalmente melhora meu humor?",
      "Como demonstro carinho pelas pessoas?",
      "O que mais me deixa animado(a)?",
      "O que eu costumo fazer quando estou sozinho(a)?",
      "Eu sou mais competitivo(a) ou tranquilo(a)?",
      "Como costumo tomar decisões importantes?",
      "Qual é o meu maior sonho atualmente?",
      "Qual hábito eu gostaria de mudar?",
      "O que nunca pode faltar na minha rotina?",
      "O que me deixa completamente sem paciência?",
      "Qual pequena atitude faz meu dia ficar melhor?",
      "Como costumo reagir quando recebo uma surpresa?",
      "Eu gosto mais de silêncio ou de música?",
      "Qual é meu horário favorito do dia?",
      "Eu costumo gastar ou economizar dinheiro?",
      "O que normalmente me faz perder a noção do tempo?",
      "Qual é meu jeito favorito de descansar?",
      "Qual característica das pessoas eu mais admiro?",
      "Qual atitude eu nunca faria com alguém que amo?",
      "Em qual situação eu me sinto mais confiante?",
      "Qual hábito meu você acredita que poucas pessoas percebem?",
      "Qual é a coisa mais espontânea que costumo fazer?",
      "Se tivesse que resumir minha personalidade em uma palavra, qual seria?",

      // SONHOS & FUTURO
      "Qual é o país que eu mais sonho conhecer?",
      "Qual cidade eu escolheria para morar no futuro?",
      "Como imagino nossa casa dos sonhos?",
      "Quero morar em casa ou apartamento?",
      "Qual é o carro dos meus sonhos?",
      "Qual profissão eu sempre quis ter?",
      "Qual é meu maior objetivo de vida?",
      "O que eu mais quero conquistar nos próximos cinco anos?",
      "Como imagino nossa rotina no futuro?",
      "Qual seria o destino perfeito para nossa lua de mel?",
      "Quero ter filhos? Quantos?",
      "Quero ter animais de estimação? Quais?",
      "Como imagino nossas férias perfeitas?",
      "Qual sonho ainda não realizei?",
      "Qual habilidade eu gostaria de aprender?",
      "Qual hobby eu gostaria de começar?",
      "Qual idioma eu gostaria de aprender?",
      "Se dinheiro não fosse problema, o que eu faria primeiro?",
      "Qual negócio eu gostaria de abrir?",
      "Em qual país eu aceitaria morar por alguns anos?",
      "Como imagino nossa aposentadoria?",
      "O que eu gostaria de conquistar junto com você?",
      "Qual é meu maior sonho profissional?",
      "Qual experiência radical eu gostaria de viver?",
      "O que eu gostaria de fazer antes dos 40 anos?",
      "Qual seria o presente perfeito para mim no futuro?",
      "Como imagino nossa família daqui a 10 anos?",
      "Qual tradição gostaria de criar para nós?",
      "O que nunca gostaria que mudasse entre nós?",
      "Qual lugar do mundo gostaria de conhecer com você?",
      "Como seria um final de semana perfeito para nós?",
      "Qual seria nosso destino ideal para passar o Ano Novo?",
      "Se pudéssemos morar em qualquer lugar, qual seria?",
      "Qual sonho você acha que eu nunca desistiria?",
      "O que eu faria se ganhasse na loteria?",
      "Qual seria minha casa ideal?",
      "Qual seria minha rotina perfeita de trabalho?",
      "O que eu gostaria de aprender juntos?",
      "Qual aventura eu gostaria de viver com você?",
      "Qual seria o encontro perfeito daqui a 20 anos?",
      "Qual conquista financeira eu mais desejo?",
      "O que eu gostaria de deixar como legado?",
      "Como imagino comemorando nossos aniversários de casamento?",
      "Qual seria meu destino perfeito para uma viagem de um mês?",
      "Se pudéssemos realizar apenas um sonho juntos, qual seria?",
      "O que eu mais espero do nosso futuro?",
      "Como imagino envelhecendo ao seu lado?",
      "O que quero que nossos filhos (ou sobrinhos) aprendam conosco?",
      "Qual promessa espero que continuemos cumprindo no futuro?",
      "Se pudesse escrever uma carta para nosso 'eu' do futuro, o que diria?",

      // CONEXÃO & RELACIONAMENTO
      "O que mais faz você se sentir amado(a)?",
      "Como eu demonstro que amo você?",
      "Qual foi o momento em que você mais se sentiu amado(a) por mim?",
      "Qual é minha principal linguagem do amor?",
      "O que eu faço que sempre melhora seu dia?",
      "Em qual momento você sente que estamos mais conectados?",
      "O que você mais admira em mim hoje?",
      "Qual atitude minha faz você sorrir automaticamente?",
      "Qual é a melhor qualidade do nosso relacionamento?",
      "O que você acredita que nos torna um casal forte?",
      "O que eu faço que faz você se sentir seguro(a)?",
      "Em qual situação eu mais demonstro carinho?",
      "O que você gostaria que fizéssemos mais juntos?",
      "Qual hábito nosso você nunca gostaria de perder?",
      "O que você mais gosta quando passamos um dia inteiro juntos?",
      "Qual momento simples mais te faz feliz ao meu lado?",
      "Quando você percebe que estou precisando de carinho?",
      "Como eu costumo demonstrar saudade?",
      "Qual é a minha forma favorita de receber carinho?",
      "O que faz você pensar 'essa é a pessoa certa para mim'?",
      "O que mais aproxima a gente como casal?",
      "Qual foi a conversa que mais fortaleceu nosso relacionamento?",
      "O que você acha que aprendemos um com o outro?",
      "Qual momento nosso faz você sentir orgulho do relacionamento?",
      "O que você acha que fazemos melhor juntos?",
      "Qual sonho você mais quer realizar ao meu lado?",
      "O que você acredita que nunca devemos deixar de fazer?",
      "Qual pequena atitude minha faz uma grande diferença?",
      "Em que situação você sente que nos entendemos sem falar nada?",
      "O que faz você confiar em mim?",
      "Qual elogio meu mais marcou você?",
      "O que você acha que eu faço melhor do que qualquer outra pessoa?",
      "Qual é a lembrança que melhor representa nosso relacionamento?",
      "Quando você percebe que eu estou feliz?",
      "Qual característica nossa mais ajuda a resolver conflitos?",
      "Qual momento fez nosso relacionamento amadurecer?",
      "Como você sabe quando preciso de apoio?",
      "O que mais faz você se sentir em paz quando estamos juntos?",
      "Qual é a tradição de casal que você gostaria de criar?",
      "Qual hábito nosso merece acontecer com mais frequência?",
      "Se pudesse agradecer por apenas uma coisa no nosso relacionamento, qual seria?",
      "Qual momento fez você pensar que nosso relacionamento tinha futuro?",
      "O que mais valoriza na nossa comunicação?",
      "Qual foi a maior demonstração de confiança entre nós?",
      "O que você acredita que ainda podemos melhorar como casal?",
      "Como você imagina que estaremos daqui a 20 anos?",
      "O que nunca deveria faltar em um relacionamento saudável?",
      "Qual é a melhor lembrança construída apenas com coisas simples?",
      "Se pudesse resumir nosso relacionamento em uma frase, qual seria?",
      "Qual palavra define o que somos hoje?",

      // QUEM É MAIS PROVÁVEL...?
      "Quem é mais provável de esquecer uma data importante?",
      "Quem é mais provável de dormir primeiro?",
      "Quem é mais provável de acordar de mau humor?",
      "Quem é mais provável de rir em um momento sério?",
      "Quem é mais provável de gastar dinheiro por impulso?",
      "Quem é mais provável de economizar até o último centavo?",
      "Quem é mais provável de fazer uma surpresa romântica?",
      "Quem é mais provável de chorar assistindo a um filme?",
      "Quem é mais provável de adotar um animal sem avisar?",
      "Quem é mais provável de esquecer onde deixou as chaves?",
      "Quem é mais provável de fazer amizade com um desconhecido?",
      "Quem é mais provável de cantar no banho?",
      "Quem é mais provável de dançar sozinho(a) em casa?",
      "Quem é mais provável de dormir no sofá?",
      "Quem é mais provável de pedir comida em vez de cozinhar?",
      "Quem é mais provável de fazer uma viagem de última hora?",
      "Quem é mais provável de ganhar na loteria e gastar tudo rapidamente?",
      "Quem é mais provável de assistir a uma série inteira em um dia?",
      "Quem é mais provável de esquecer de responder mensagens?",
      "Quem é mais provável de rir da própria piada?",
      "Quem é mais provável de fazer uma loucura por amor?",
      "Quem é mais provável de organizar uma viagem inteira?",
      "Quem é mais provável de chegar atrasado(a)?",
      "Quem é mais provável de se perder em um lugar novo?",
      "Quem é mais provável de querer tirar muitas fotos?",
      "Quem é mais provável de experimentar uma comida diferente?",
      "Quem é mais provável de fazer compras sem precisar?",
      "Quem é mais provável de vencer um jogo de tabuleiro?",
      "Quem é mais provável de começar uma academia e desistir?",
      "Quem é mais provável de convencer o outro a fazer algo?",
      "Quem é mais provável de esquecer um aniversário?",
      "Quem é mais provável de maratonar filmes até de madrugada?",
      "Quem é mais provável de fazer um discurso emocionante?",
      "Quem é mais provável de ganhar um reality show?",
      "Quem é mais provável de sobreviver em uma ilha deserta?",
      "Quem é mais provável de dormir durante uma viagem?",
      "Quem é mais provável de cozinhar um jantar romântico?",
      "Quem é mais provável de dar o primeiro passo em uma discussão para fazer as pazes?",
      "Quem é mais provável de contar uma história exagerando os detalhes?",
      "Quem é mais provável de rir até chorar?",
      "Quem é mais provável de fazer uma tatuagem por impulso?",
      "Quem é mais provável de lembrar de todos os detalhes de uma conversa?",
      "Quem é mais provável de esquecer a carteira em casa?",
      "Quem é mais provável de ficar famoso(a)?",
      "Quem é mais provável de criar uma invenção maluca?",
      "Quem é mais provável de fazer uma festa surpresa?",
      "Quem é mais provável de topar qualquer aventura?",
      "Quem é mais provável de querer passar o domingo inteiro na cama?",
      "Quem é mais provável de ganhar um concurso de simpatia?",
      "Quem é mais provável de dizer 'eu te amo' primeiro?",

      // VOCÊ PREFERE...?
      "Você prefere viajar o mundo ou construir a casa dos sonhos?",
      "Você prefere praia ou montanha para passar férias comigo?",
      "Você prefere um jantar romântico em casa ou em um restaurante?",
      "Você prefere ganhar um presente caro ou uma surpresa feita por mim?",
      "Você prefere assistir a um filme ou jogar algo juntos?",
      "Você prefere acordar cedo para aproveitar o dia ou dormir até mais tarde comigo?",
      "Você prefere uma viagem de aventura ou um resort para descansar?",
      "Você prefere cozinhar juntos ou pedir comida?",
      "Você prefere uma declaração de amor em público ou em particular?",
      "Você prefere passar um final de semana sem celular ou sem televisão?",
      "Você prefere morar na cidade ou no interior?",
      "Você prefere ter muitos animais de estimação ou viajar mais?",
      "Você prefere sair todos os finais de semana ou ficar em casa?",
      "Você prefere receber flores ou chocolates?",
      "Você prefere uma noite de jogos ou uma noite de filmes?",
      "Você prefere fazer uma viagem surpresa ou planejar tudo?",
      "Você prefere ganhar mais tempo livre ou mais dinheiro?",
      "Você prefere comemorar aniversários em grande estilo ou de forma simples?",
      "Você prefere passar um dia inteiro conversando ou fazendo atividades?",
      "Você prefere conhecer um país novo ou voltar ao seu lugar favorito?",
      "Você prefere café da manhã na cama ou um jantar preparado por mim?",
      "Você prefere um piquenique ou um passeio noturno?",
      "Você prefere fazer trilha ou passear na praia?",
      "Você prefere morar perto da família ou em outro estado?",
      "Você prefere um relacionamento cheio de aventuras ou de rotina tranquila?",
      "Você prefere viajar de carro ou de avião?",
      "Você prefere um encontro planejado ou totalmente espontâneo?",
      "Você prefere ganhar um álbum de fotos ou um vídeo com nossas lembranças?",
      "Você prefere receber um abraço ou um elogio quando está triste?",
      "Você prefere viver sem internet ou sem televisão?",
      "Você prefere um cachorro ou um gato como companheiro?",
      "Você prefere cozinhar comigo ou aprender algo novo juntos?",
      "Você prefere um show ou um cinema?",
      "Você prefere sair para dançar ou ficar conversando em casa?",
      "Você prefere um presente útil ou um presente romântico?",
      "Você prefere dormir cedo ou virar a madrugada conversando?",
      "Você prefere uma cabana na montanha ou uma casa na praia?",
      "Você prefere fazer exercícios comigo ou passear juntos?",
      "Você prefere uma surpresa toda semana ou uma grande surpresa por mês?",
      "Você prefere que eu escolha o próximo encontro ou escolher você?",
      "Você prefere guardar dinheiro para viajar ou para comprar uma casa?",
      "Você prefere uma festa grande ou um jantar a dois?",
      "Você prefere reviver nosso primeiro encontro ou criar uma lembrança totalmente nova?",
      "Você prefere uma viagem nacional ou internacional?",
      "Você prefere um dia inteiro sem compromissos ou um dia cheio de aventuras?",
      "Você prefere um relacionamento cheio de rotina ou cheio de novidades?",
      "Você prefere um beijo inesperado ou um abraço demorado?",
      "Você prefere receber cartas ou mensagens?",
      "Você prefere comemorar todas as pequenas conquistas ou apenas as grandes?",
      "Você prefere viver cem aventuras ou cem dias tranquilos comigo?",

      // PERGUNTAS PROFUNDAS
      "Qual foi a maior lição que nosso relacionamento te ensinou?",
      "Em que momento você mais cresceu como pessoa depois que nos conhecemos?",
      "O que você acredita que nunca deve faltar em um relacionamento?",
      "O que significa amor para você hoje?",
      "O que faz você confiar verdadeiramente em alguém?",
      "Qual foi seu maior medo ao iniciar nosso relacionamento?",
      "O que você mais admira na forma como resolvemos problemas?",
      "Existe alguma qualidade minha que inspira você?",
      "Qual lembrança nossa você gostaria de guardar para sempre?",
      "Como você imagina nós dois daqui a 30 anos?",
      "Qual momento fez você perceber que amadurecemos como casal?",
      "O que faz você se sentir completamente seguro(a) ao meu lado?",
      "O que você gostaria que eu entendesse melhor sobre você?",
      "Existe algo que você nunca me contou por falta de oportunidade?",
      "Qual é sua maior gratidão em relação ao nosso relacionamento?",
      "O que você acredita que fazemos melhor do que muitos casais?",
      "Qual foi a conversa mais importante que tivemos?",
      "O que você acha que ainda podemos melhorar juntos?",
      "O que faz você sentir orgulho da nossa história?",
      "Qual hábito nosso merece durar para sempre?",
      "Quando você se sente mais compreendido(a) por mim?",
      "Existe alguma meta que você gostaria que perseguíssemos juntos?",
      "O que você espera que nunca mude entre nós?",
      "O que faz um dia comum se tornar especial ao meu lado?",
      "Qual foi a atitude minha que mais fortaleceu sua confiança?",
      "Como você define felicidade em um relacionamento?",
      "Qual lembrança nossa sempre consegue te emocionar?",
      "O que você mais espera construir comigo nos próximos anos?",
      "Existe algum sonho que você só realizaria comigo?",
      "Como você gostaria que as pessoas descrevessem nosso relacionamento?",
      "O que faz você sentir que estamos evoluindo juntos?",
      "O que significa parceria para você?",
      "Qual foi o maior desafio que superamos?",
      "O que você aprendeu sobre si mesmo(a) estando comigo?",
      "Existe alguma característica minha que mudou sua forma de ver o mundo?",
      "O que você gostaria de agradecer por nunca ter dito?",
      "O que faz você escolher estar comigo todos os dias?",
      "Como você gostaria de celebrar nossas conquistas no futuro?",
      "O que faz você sentir paz quando estamos juntos?",
      "Qual é o maior sonho que você deseja dividir comigo?",
      "O que você acredita que torna nosso amor único?",
      "O que você gostaria que fizéssemos mais vezes?",
      "Qual é a memória mais valiosa que construímos?",
      "Como você acha que enfrentaremos os desafios do futuro?",
      "Se pudesse eternizar um momento nosso, qual seria?",
      "Qual promessa você gostaria que nunca quebrássemos?",
      "Qual é o maior presente que nosso relacionamento trouxe para sua vida?",
      "O que você espera que continuemos aprendendo um com o outro?",
      "Qual palavra resume nossa história até aqui?",
      "Se pudesse deixar uma mensagem para nosso 'eu' do futuro, qual seria?",

      // COMPLETE A FRASE
      "Eu me sinto mais feliz quando nós...",
      "O melhor dia que já passamos juntos foi...",
      "O momento em que mais senti orgulho de você foi...",
      "Meu lugar favorito para estar é...",
      "Um sonho que quero realizar com você é...",
      "Quando penso no nosso futuro, imagino...",
      "A primeira coisa que me vem à cabeça quando penso em você é...",
      "O melhor presente que você já me deu foi...",
      "A comida que mais gosto de dividir com você é...",
      "A viagem perfeita para nós seria...",
      "O nosso maior ponto forte é...",
      "A qualidade sua que mais admiro é...",
      "Quando estou triste, eu gostaria que você...",
      "O melhor abraço é aquele...",
      "O nosso encontro perfeito começa com...",
      "Um hábito nosso que nunca quero perder é...",
      "O momento mais engraçado da nossa história foi...",
      "A música que representa nosso relacionamento é...",
      "O filme que mais combina com a gente é...",
      "O que mais me faz rir em você é...",
      "Meu maior sonho ao seu lado é...",
      "O que mais me faz sentir amado(a) é...",
      "A lembrança que nunca quero esquecer é...",
      "O dia perfeito termina com...",
      "Se pudéssemos viajar agora, iríamos para...",
      "Uma tradição que quero criar com você é...",
      "Quando brigamos, o mais importante é...",
      "A melhor surpresa que poderia receber de você seria...",
      "O melhor elogio que já recebi foi...",
      "Meu lugar favorito no mundo é...",
      "O melhor café da manhã é aquele que...",
      "O que mais gosto de fazer nas férias é...",
      "Nosso próximo desafio deveria ser...",
      "O que nunca pode faltar em nosso relacionamento é...",
      "A maior aventura que ainda quero viver é...",
      "Minha maior motivação atualmente é...",
      "O dia ideal ao seu lado teria...",
      "Um momento simples que me faz feliz é...",
      "A coisa mais fofa que você faz é...",
      "Meu maior objetivo para nós é...",
      "Quando penso em envelhecer, imagino...",
      "A maior conquista que teremos será...",
      "Se eu pudesse reviver um momento, seria...",
      "O melhor cheiro do mundo é...",
      "O carinho que mais gosto de receber é...",
      "A melhor conversa acontece quando...",
      "Eu me sinto mais conectado(a) quando...",
      "Nossa próxima foto deveria ser em...",
      "O melhor final de semana seria...",
      "O amor, para mim, significa...",

      // ADIVINHE MINHA RESPOSTA
      "Qual comida eu escolheria para comer hoje?",
      "Se eu pudesse viajar amanhã, para onde iria?",
      "Qual filme eu escolheria para assistir agora?",
      "Qual música eu colocaria para tocar?",
      "Qual sobremesa eu pediria neste momento?",
      "Se eu pudesse comprar qualquer coisa hoje, o que seria?",
      "Qual é meu restaurante favorito?",
      "O que eu faria em um dia totalmente livre?",
      "Qual é meu maior sonho atualmente?",
      "Qual presente mais me deixaria feliz?",
      "Qual é meu maior medo?",
      "Qual palavra melhor me define?",
      "Qual qualidade minha eu mais valorizo?",
      "Qual defeito eu gostaria de mudar?",
      "Qual viagem quero fazer primeiro?",
      "Qual é meu maior objetivo financeiro?",
      "Se eu pudesse mudar de cidade hoje, qual escolheria?",
      "Qual seria meu emprego dos sonhos?",
      "O que mais me faz relaxar?",
      "Qual hobby eu gostaria de aprender?",
      "O que mais me irrita?",
      "Qual situação sempre me deixa feliz?",
      "Qual seria meu destino ideal para férias?",
      "Qual é meu maior vício saudável?",
      "Qual foi o melhor presente que já recebi?",
      "O que eu mais gosto de fazer quando estou com você?",
      "Qual é meu lugar favorito para descansar?",
      "Se eu ganhasse um milhão hoje, qual seria minha primeira compra?",
      "O que eu nunca deixaria de fazer?",
      "Qual é minha maior prioridade atualmente?",
      "Qual é meu maior sonho para nós?",
      "O que mais gosto em um domingo?",
      "Qual lembrança nossa mais me emociona?",
      "Qual foi nosso melhor encontro?",
      "Qual comida eu jamais recusaria?",
      "Qual objeto eu salvaria em um incêndio?",
      "Qual aplicativo eu mais uso?",
      "Qual é minha série favorita atualmente?",
      "O que eu faria se tivesse uma semana de férias?",
      "Qual seria meu animal de estimação ideal?",
      "Qual cidade quero conhecer primeiro?",
      "O que eu mais admiro em você?",
      "Como eu demonstro carinho normalmente?",
      "O que me deixa completamente animado(a)?",
      "Qual seria minha casa dos sonhos?",
      "O que mais gosto de fazer antes de dormir?",
      "Qual hábito nunca vou abandonar?",
      "Qual é minha maior motivação para o futuro?",
      "Qual momento nosso eu reviveria?",
      "Se eu pudesse responder com apenas uma palavra sobre nosso relacionamento, qual seria?",

      // RED FLAGS & GREEN FLAGS
      "Qual atitude faz você confiar imediatamente em alguém?",
      "O que é indispensável em um relacionamento saudável?",
      "Qual pequena atitude demonstra carinho no dia a dia?",
      "O que faz você se sentir realmente ouvido(a)?",
      "Qual qualidade você mais admira em um parceiro?",
      "O que faz uma discussão terminar de forma saudável?",
      "Qual demonstração de respeito é mais importante para você?",
      "O que faz você sentir segurança em um relacionamento?",
      "Qual hábito de casal você considera essencial?",
      "O que nunca deveria faltar em uma boa comunicação?",
      "O que faz você pensar 'essa pessoa vale a pena'?",
      "Qual demonstração de maturidade você mais valoriza?",
      "Como alguém conquista sua confiança?",
      "O que faz você admirar ainda mais o parceiro?",
      "Qual gesto simples significa muito para você?",
      "Como você demonstra gratidão no relacionamento?",
      "O que fortalece a parceria entre duas pessoas?",
      "Qual atitude faz você sentir orgulho do parceiro?",
      "Como você gosta que um conflito seja resolvido?",
      "Qual é a maior prova de amor no dia a dia?",
      "O que faz você perder a confiança em alguém?",
      "Qual comportamento considera desrespeitoso?",
      "O que mais desgasta um relacionamento?",
      "Qual hábito você acredita que deve ser evitado?",
      "O que mais machuca durante uma discussão?",
      "Qual atitude demonstra falta de consideração?",
      "O que faria você repensar um relacionamento?",
      "Qual comportamento demonstra imaturidade?",
      "O que nunca deveria acontecer entre um casal?",
      "Qual erro pode ser evitado com diálogo?",
      "Como identificar quando alguém não está sendo sincero?",
      "Qual atitude demonstra falta de comprometimento?",
      "O que mais dificulta uma boa comunicação?",
      "Qual hábito pode afastar um casal aos poucos?",
      "Como perceber quando alguém não está ouvindo de verdade?",
      "Qual comportamento demonstra egoísmo?",
      "O que faz você sentir que não está sendo valorizado(a)?",
      "O que você faria diferente em uma discussão?",
      "Qual atitude merece um pedido de desculpas?",
      "O que significa respeito para você?",
      "Qual comportamento aproxima um casal todos os dias?",
      "Como construir confiança ao longo do tempo?",
      "O que faz um relacionamento durar?",
      "O que demonstra maturidade emocional?",
      "Como você sabe que pode contar comigo?",
      "O que mais fortalece nossa amizade além do namoro?",
      "Qual é a maior Green Flag que você vê em mim?",
      "Qual é uma Green Flag que você gostaria de desenvolver?",
      "Qual Red Flag você acredita que todo casal deveria evitar?",
      "Qual conselho daria para um casal que está começando?",

      // VIAGENS & AVENTURAS
      "Qual é o primeiro país que você gostaria de visitar comigo?",
      "Qual cidade brasileira você sonha conhecer comigo?",
      "Praia, montanha ou campo?",
      "Qual viagem você repetiria sem pensar duas vezes?",
      "Qual destino combina mais com nosso jeito?",
      "Se pudéssemos viajar amanhã, para onde iríamos?",
      "Você prefere uma viagem luxuosa ou uma aventura econômica?",
      "Qual seria nossa viagem dos sonhos?",
      "O que não pode faltar na mala?",
      "Quem seria mais organizado(a) para fazer as malas?",
      "Você prefere viajar de carro, avião ou trem?",
      "Qual estação do ano é melhor para viajar?",
      "Você toparia um mochilão comigo?",
      "Qual lugar do mundo parece ter sido feito para nós?",
      "Qual comida típica você gostaria de experimentar?",
      "Você faria um passeio de balão comigo?",
      "Você encararia um salto de paraquedas?",
      "Qual esporte radical gostaria de experimentar?",
      "Qual parque de diversões você mais quer conhecer?",
      "Você faria um cruzeiro comigo?",
      "Você prefere hotel, pousada ou chalé?",
      "Qual seria o destino perfeito para comemorar nosso aniversário de namoro?",
      "Você gostaria de conhecer a neve comigo?",
      "Você passaria uma semana sem internet durante uma viagem?",
      "Qual seria o destino perfeito para um final de semana?",
      "Você toparia dormir em um acampamento?",
      "Qual cidade romântica você gostaria de visitar?",
      "Você prefere viajar planejando tudo ou improvisando?",
      "Qual lembrança de viagem você gostaria de criar?",
      "O que não pode faltar em uma viagem perfeita?",
      "Você faria uma road trip pelo Brasil?",
      "Qual lugar você sonha em ver o pôr do sol comigo?",
      "Você gostaria de visitar uma das sete maravilhas do mundo?",
      "Qual seria nosso destino perfeito no inverno?",
      "E no verão?",
      "Qual viagem você faria apenas nós dois?",
      "Qual país você acredita que combina mais com nosso estilo?",
      "Se tivéssemos um mês de férias, como aproveitaríamos?",
      "Você gostaria de morar em outro país por um tempo?",
      "Qual seria a primeira atração turística que visitaríamos?",
      "Qual lembrança você sempre compraria em uma viagem?",
      "Qual destino gastronômico mais te interessa?",
      "Qual viagem seria perfeita para descansar?",
      "Qual seria perfeita para aventura?",
      "Você toparia viajar sem saber o destino?",
      "Qual lugar gostaria de conhecer antes dos 40 anos?",
      "Qual seria nosso roteiro ideal de 15 dias?",
      "Qual viagem você faria todos os anos?",
      "O que faria uma viagem ser inesquecível?",
      "Se pudéssemos embarcar agora, qual seria nosso destino?",

      // INFÂNCIA & FAMÍLIA
      "Como você era quando criança?",
      "Qual era seu desenho favorito?",
      "Qual era seu brinquedo favorito?",
      "Qual era sua brincadeira favorita?",
      "Qual foi sua melhor lembrança da infância?",
      "Quem era seu melhor amigo(a) na escola?",
      "Qual matéria você mais gostava?",
      "Qual matéria você menos gostava?",
      "Você aprontava muito quando era pequeno(a)?",
      "Qual foi a maior travessura que já fez?",
      "O que você sonhava ser quando crescesse?",
      "Quem mais te inspirava na infância?",
      "Qual comida lembra sua infância?",
      "Qual música lembra sua infância?",
      "Você tinha algum apelido quando era criança?",
      "Como era seu quarto quando pequeno(a)?",
      "Qual era seu maior medo quando criança?",
      "Qual foi seu aniversário mais marcante?",
      "Você já quebrou alguma coisa escondido?",
      "Como era sua relação com seus irmãos?",
      "Qual tradição da sua família você mais gosta?",
      "O que sua família faz que é único?",
      "Quem cozinha melhor na sua família?",
      "Qual viagem em família mais te marcou?",
      "Qual foi a melhor festa em família que você participou?",
      "Qual costume familiar você gostaria de manter?",
      "O que sua família te ensinou de mais importante?",
      "Qual parente você mais admira?",
      "Como eram seus Natais quando criança?",
      "Você gostava mais das férias ou das aulas?",
      "Qual foi seu primeiro animal de estimação?",
      "Você colecionava alguma coisa?",
      "Qual era seu maior sonho aos 10 anos?",
      "Você gostava de videogame? Qual?",
      "Qual desenho você assistia todos os dias?",
      "Você já ganhou algum prêmio na escola?",
      "Qual era sua brincadeira favorita no recreio?",
      "Você era tímido(a) ou bagunceiro(a)?",
      "O que mais sente saudade da infância?",
      "Qual foi seu maior mico quando criança?",
      "Se pudesse reviver um dia da infância, qual seria?",
      "Qual comida sua mãe ou pai fazia que você sente falta?",
      "Como era sua rotina nas férias escolares?",
      "Qual era seu personagem favorito?",
      "Qual era seu maior talento quando pequeno(a)?",
      "Qual foi sua primeira viagem?",
      "Qual lembrança de família mais te emociona?",
      "O que você gostaria de ensinar aos seus futuros filhos?",
      "Qual valor você aprendeu em casa e leva até hoje?",
      "Qual é a melhor lembrança da sua infância?",

      // MOMENTOS ENGRAÇADOS & VERGONHAS
      "Qual foi o maior mico que você já pagou?",
      "Qual situação faz você rir só de lembrar?",
      "Qual foi a coisa mais engraçada que aconteceu entre nós?",
      "Qual foi a maior vergonha que já passou comigo?",
      "Você já caiu em público? Como foi?",
      "Qual foi a mensagem enviada para a pessoa errada?",
      "Qual foi a pior gafe que já cometeu?",
      "Qual foi a situação mais constrangedora da escola?",
      "Você já chamou alguém pelo nome errado?",
      "Qual foi a mentira mais boba que contou?",
      "Você já passou vergonha tentando impressionar alguém?",
      "Qual foi o maior desastre que já fez na cozinha?",
      "Você já esqueceu uma data importante?",
      "Qual foi a situação mais engraçada em uma viagem?",
      "Qual foi a maior trapalhada que já fez?",
      "Você já caiu da cadeira?",
      "Qual foi o maior susto que já levou?",
      "Você já riu em um momento que não podia?",
      "Qual foi a piada mais sem graça que você já contou?",
      "Qual foi a maior vergonha que passou na frente da família?",
      "Qual situação nossa sempre faz você rir?",
      "Qual foi o maior perrengue em um encontro?",
      "Você já derrubou comida em alguém?",
      "Qual foi sua pior experiência tentando cozinhar?",
      "Você já esqueceu onde estacionou o carro?",
      "Qual foi a compra mais inútil que já fez?",
      "Qual foi a maior vergonha na academia?",
      "Qual foi o maior erro por distração?",
      "Você já tropeçou por estar olhando o celular?",
      "Qual foi a foto mais engraçada que já tiramos?",
      "Qual foi o apelido mais engraçado que já recebeu?",
      "Você já dormiu em um lugar totalmente inesperado?",
      "Qual foi a história mais absurda que já viveu?",
      "Qual foi a maior coincidência da sua vida?",
      "Você já fez uma pegadinha que deu errado?",
      "Qual foi o maior susto que já pregaram em você?",
      "Você já esqueceu o próprio celular em algum lugar?",
      "Qual foi o maior ataque de riso que já teve?",
      "Qual situação nossa renderia uma boa comédia?",
      "Qual momento você gostaria de apagar de tanta vergonha?",
      "Qual foi a desculpa mais criativa que já inventou?",
      "Qual foi o pior presente que já recebeu?",
      "Qual foi a situação mais aleatória que já viveu?",
      "Qual foi o maior erro de digitação que já enviou?",
      "Você já confundiu uma pessoa com outra?",
      "Qual situação mais engraçada aconteceu em uma festa?",
      "Qual foi a maior vergonha em público?",
      "Qual foi o momento em que rimos até chorar?",
      "Qual foi o maior caos que vivemos juntos?",
      "Qual história sempre contamos para os amigos porque é engraçada?"
    ],
    dares: [
      // CARINHO & AFETO
      "Faça um elogio sincero de 30 segundos olhando nos olhos do parceiro.",
      "Dê um abraço apertado de 1 minuto em silêncio no parceiro.",
      "Faça um cafuné gostoso de 2 minutos no parceiro.",
      "Faça uma massagem rápida de ombros no parceiro.",
      "Segure a mão do parceiro e diga 3 coisas que ama nele(a).",
      "Dê um beijo na testa do parceiro com carinho.",
      "Faça carinho no rosto do parceiro por 1 minuto.",
      "Dê um beijo demorado na mão do parceiro.",
      "Abrace o parceiro por trás e sussurre algo fofo no ouvido.",
      "Faça um cafuné enquanto conta sua memória favorita do casal.",

      // DECLARAÇÕES & PALAVRAS
      "Grave um áudio de 30 segundos declarando seu amor.",
      "Diga 5 qualidades do parceiro sem repetir nenhuma.",
      "Improvise uma poesia de amor sobre o parceiro.",
      "Fale por 1 minuto sobre o porquê de ter se apaixonado.",
      "Diga algo que nunca disse ao parceiro mas sempre quis dizer.",
      "Escreva um bilhete de amor em 1 minuto e entregue.",
      "Cante um trecho de uma música romântica para o parceiro.",
      "Invente um apelido novo e carinhoso para o parceiro.",
      "Conte a história de como se apaixonou como se fosse um filme.",
      "Diga 3 motivos pelos quais escolhe o parceiro todos os dias.",

      // AÇÕES DIVERTIDAS
      "Dance uma música lenta abraçado(a) com o parceiro.",
      "Faça uma imitação engraçada do parceiro.",
      "Tire uma selfie fofa com o parceiro agora.",
      "Faça o parceiro rir em menos de 15 segundos.",
      "Recrie a pose de uma foto antiga do casal.",
      "Crie uma coreografia boba de 30 segundos com o parceiro.",
      "Faça uma mímica de um momento especial do casal.",
      "Conte uma piada para o parceiro (tem que fazer rir!).",
      "Deixe o parceiro escolher uma música e dance para ele(a).",
      "Faça um coração com as mãos e tire uma foto.",

      // MIMOS & CUIDADOS
      "Prepare uma bebida para o parceiro agora.",
      "Faça uma massagem nos pés do parceiro por 2 minutos.",
      "Passe hidratante nas mãos do parceiro com carinho.",
      "Ajeite o cabelo do parceiro de um jeito fofo.",
      "Cubra o parceiro com uma manta e dê um beijo.",
      "Prepare um lanche surpresa para o parceiro.",
      "Faça uma massagem no couro cabeludo por 2 minutos.",
      "Esquente as mãos e faça carinho no rosto do parceiro.",

      // DESAFIOS EMOCIONAIS
      "Olhe nos olhos do parceiro por 1 minuto em silêncio.",
      "Diga o que mais admira no parceiro sem desviar o olhar.",
      "Conte um segredo que nunca contou a ninguém.",
      "Descreva o dia perfeito que gostaria de viver com o parceiro.",
      "Diga qual momento do relacionamento mais te emocionou.",
      "Faça uma promessa para o futuro do casal.",
      "Agradeça por algo que o parceiro fez e nunca soube que notou.",
      "Diga como imagina vocês dois daqui a 10 anos.",
      "Relembre o primeiro encontro e diga o que sentiu.",
      "Descreva o parceiro em 3 palavras e explique cada uma."
    ]
  },
  spicy: {
    truths: [
      // FANTASIAS & DESEJOS
      "Qual é a sua maior fantasia secreta ou ousada ao meu lado?",
      "Qual lugar inusitado você já teve vontade de fazer amor?",
      "O que te dá arrepios instantâneos de excitação quando eu faço?",
      "Qual posição você quer muito tentar hoje?",
      "O que mais te excita em mim?",
      "Qual peça de roupa minha te deixa mais atraído(a)?",
      "Qual parte do meu corpo você mais gosta de tocar?",
      "Qual cenário você fantasia para uma noite perfeita?",
      "O que eu faço na cama que te deixa louco(a)?",
      "Qual é sua zona mais sensível que eu ainda não descobri?",

      // CONFISSÕES OUSADAS
      "Qual é a coisa mais ousada que já pensou em fazer comigo?",
      "Você já teve algum sonho erótico comigo? Conte.",
      "Qual foi a vez que mais sentiu desejo por mim?",
      "O que te faz sentir mais atraído(a) por mim no dia a dia?",
      "Se pudesse descrever nossa química em uma palavra, qual seria?",
      "Qual foi o momento mais quente que já vivemos juntos?",
      "O que eu poderia fazer para te surpreender na intimidade?",
      "Qual é a coisa que mais te provoca quando estamos juntos?",
      "Você prefere ser dominante ou submisso(a) na cama?",
      "O que mais gosta: preliminares longas ou ir direto ao ponto?",

      // INTIMIDADE PROFUNDA
      "Qual tipo de toque te deixa mais arrepiado(a)?",
      "O que mais te excita: olhar, toque ou palavras?",
      "Qual sussurro no ouvido te deixaria sem reação?",
      "Qual é o melhor horário do dia para você transar?",
      "Onde no corpo você mais gosta de ser beijado(a)?",
      "O que faz você se sentir mais desejado(a)?",
      "Qual perfume ou cheiro te deixa excitado(a)?",
      "O que te deixa mais confortável para se abrir na intimidade?",
      "Qual é a sua definição de uma noite perfeita?",
      "O que mais valoriza na nossa vida sexual?",

      // LIBERAL & SEM FILTRO
      "Qual fantasia a três você já imaginou?",
      "Você já sentiu curiosidade por alguma prática diferente? Qual?",
      "O que pensa sobre usar brinquedos na relação?",
      "Qual é o limite que você nunca ultrapassaria?",
      "Já pensou em gravar um momento íntimo nosso?",
      "O que acha de sexo em lugares públicos (com discrição)?",
      "Qual é sua opinião sobre roleplay/fantasia de personagens?",
      "Você toparia ir a uma festa liberal comigo?",
      "O que mais te atrai na ideia de explorar coisas novas juntos?",
      "Qual regra você criaria se experimentássemos algo liberal?",
      "O que significa liberdade sexual para você no nosso relacionamento?",
      "Já se imaginou em um cenário de swing? O que sentiu?",
      "Qual seria seu limite em uma experiência liberal?",
      "O que te deixaria mais confortável para explorar novidades?",
      "Qual é a coisa mais ousada que toparia fazer se eu propusesse?",
      "O que acha de assistir conteúdo adulto juntos?",
      "Já pensou em usar fantasias ou cosplay na cama?",
      "O que te excita mais: o proibido ou o romântico?",
      "Qual experiência nova você gostaria de tentar neste mês?",
      "Se não existisse julgamento, o que você mais queria experimentar?"
    ],
    dares: [
      // BEIJOS & PROVOCAÇÕES
      "Dê 10 beijos provocantes pelo pescoço e colo do parceiro.",
      "Morda levemente a orelha do parceiro e dê um sussurro ousado.",
      "Dê um beijo demorado e apaixonado de pelo menos 30 segundos.",
      "Beije o parceiro da nuca até a orelha bem devagar.",
      "Dê beijos leves pela barriga do parceiro por 1 minuto.",
      "Morda levemente o lábio inferior do parceiro durante um beijo.",
      "Dê um beijo no ombro do parceiro e vá subindo até o pescoço.",
      "Beije todos os dedos da mão do parceiro sensualmente.",
      "Dê um beijo de cinema: segure o rosto do parceiro com as duas mãos.",
      "Faça uma trilha de beijos do pescoço até o ombro.",

      // TOQUES & CARÍCIAS SENSUAIS
      "Faça uma massagem sensual nas costas do parceiro por 2 minutos.",
      "Passe os dedos levemente pelo braço do parceiro causando arrepios.",
      "Acaricie a nuca do parceiro enquanto sussurra algo ousado.",
      "Faça carinho nas costas do parceiro por baixo da roupa.",
      "Passe a ponta dos dedos pela linha da cintura do parceiro.",
      "Faça uma massagem sensual nas pernas do parceiro por 2 minutos.",
      "Acaricie o rosto do parceiro e depois puxe para um beijo.",
      "Passe as unhas levemente pelas costas do parceiro.",
      "Faça carinho na parte interna do braço do parceiro devagar.",
      "Segure a cintura do parceiro e puxe para perto.",

      // PROVOCAÇÕES OUSADAS
      "Retire uma peça de roupa do parceiro usando apenas uma mão.",
      "Tire uma peça de roupa sua de forma provocante.",
      "Sussurre no ouvido do parceiro a coisa mais ousada que quer fazer hoje.",
      "Faça um strip tease de 30 segundos para o parceiro.",
      "Olhe nos olhos do parceiro e descreva o que faria se estivessem sozinhos.",
      "Passe um gelo pelo pescoço do parceiro.",
      "Vende os olhos do parceiro e dê beijos em 5 lugares diferentes.",
      "Dance sensualmente no colo do parceiro por 30 segundos.",
      "Mande uma mensagem ousada para o parceiro na frente dele(a).",
      "Sussurre uma fantasia no ouvido do parceiro.",

      // JOGOS DE SEDUÇÃO
      "Deixe o parceiro te tocar onde quiser por 30 segundos.",
      "Provoque o parceiro por 1 minuto sem deixar que te beije.",
      "Escolha uma parte do corpo do parceiro e dê atenção por 1 minuto.",
      "Faça o parceiro fechar os olhos e provoque com toques leves.",
      "Desafie o parceiro: quem consegue provocar mais em 30 segundos?",
      "Passe a língua levemente pelo pescoço do parceiro.",
      "Sopre levemente na nuca do parceiro e veja a reação.",
      "Segure o parceiro pelas mãos acima da cabeça e dê um beijo.",
      "Faça carinho na coxa do parceiro enquanto olha nos olhos.",
      "Sente no colo do parceiro e sussurre o que está sentindo.",

      // DESAFIOS LIBERAIS
      "Escolha uma fantasia (enfermeira, bombeiro, etc.) e interprete por 1 minuto.",
      "Deixe o parceiro te despir até onde se sentir confortável.",
      "Faça uma massagem com óleo ou hidratante no corpo do parceiro.",
      "Crie um cenário de roleplay e atue por 2 minutos.",
      "Escolha um vídeo ou foto provocante e recrie a pose juntos.",
      "Dê comandos ao parceiro por 1 minuto (ele deve obedecer!).",
      "Deixe o parceiro dar comandos por 1 minuto (você obedece!).",
      "Provoque o parceiro até ele(a) não aguentar e te puxar.",
      "Descreva em detalhes o que gostaria de fazer com o parceiro agora.",
      "Escolham juntos uma fantasia nova para realizar esta noite."
    ]
  }
};

// Quiz do Casal Questions (100 perguntas em 5 categorias)
const QUIZ_QUESTIONS = [
  // =========================
  // GOSTOS & PREFERÊNCIAS (1-20)
  // =========================
  "Qual é minha comida favorita?",
  "Qual é minha bebida favorita?",
  "Qual é meu filme favorito?",
  "Qual é minha série favorita?",
  "Qual é minha música favorita no momento?",
  "Qual é meu artista ou banda favorita?",
  "Qual é minha cor favorita?",
  "Qual é minha estação do ano favorita?",
  "Qual é meu hobby favorito?",
  "Qual é meu doce favorito?",
  "Qual é minha pizza favorita?",
  "Qual é meu restaurante favorito?",
  "Qual é meu animal favorito?",
  "Qual é meu jogo favorito?",
  "Qual é meu destino de viagem favorito?",
  "Qual é meu esporte favorito para assistir ou praticar?",
  "Qual é minha rede social favorita?",
  "Qual é o momento do dia que eu mais gosto?",
  "Qual é minha sobremesa favorita?",
  "Qual é a primeira coisa que eu escolho quando quero relaxar?",

  // =========================
  // MEMÓRIAS DO CASAL (21-40)
  // =========================
  "Onde foi nosso primeiro encontro?",
  "Quem tomou a iniciativa do primeiro beijo?",
  "Qual foi a primeira viagem que fizemos juntos?",
  "Qual foi o momento mais engraçado que já vivemos juntos?",
  "Qual foi o melhor presente que já te dei?",
  "Qual foi o primeiro filme que assistimos juntos?",
  "Qual foi nossa primeira foto juntos?",
  "Qual foi o restaurante do nosso primeiro date?",
  "Qual foi o maior perrengue que enfrentamos juntos?",
  "Qual foi o dia mais especial do nosso relacionamento até hoje?",
  "Qual foi a primeira música que marcou nosso relacionamento?",
  "Qual foi a viagem mais divertida que fizemos?",
  "Qual foi a primeira impressão que tivemos um do outro?",
  "Qual momento fez você perceber que estava apaixonado(a)?",
  "Qual foi nossa maior conquista como casal?",
  "Qual foi a situação mais romântica que vivemos?",
  "Qual foi a melhor surpresa que já recebemos um do outro?",
  "Qual foi a lembrança mais emocionante que temos juntos?",
  "Qual foi a briga que mais nos fez crescer como casal?",
  "Qual momento você gostaria de reviver exatamente igual?",

  // =========================
  // PERSONALIDADE & HÁBITOS (41-60)
  // =========================
  "Qual é minha maior mania?",
  "O que mais me irrita no dia a dia?",
  "O que sempre consegue me fazer rir?",
  "Qual é meu maior medo?",
  "Como eu costumo dormir?",
  "Qual é meu horário favorito para acordar?",
  "O que eu faço quando estou nervoso(a)?",
  "Qual é meu maior defeito?",
  "Qual é minha maior qualidade?",
  "Qual hábito eu nunca consigo abandonar?",
  "Como eu demonstro que estou com saudade?",
  "O que eu faço quando estou muito feliz?",
  "O que eu costumo fazer quando estou triste?",
  "Qual é minha maior insegurança?",
  "Qual é a primeira coisa que faço ao acordar?",
  "Qual é a última coisa que faço antes de dormir?",
  "Como gosto de passar um domingo livre?",
  "Qual é meu maior vício ou costume?",
  "O que sempre me deixa de bom humor?",
  "Qual situação costuma me deixar ansioso(a)?",

  // =========================
  // SONHOS & FUTURO (61-80)
  // =========================
  "Qual é minha viagem dos sonhos?",
  "Em que lugar eu gostaria de morar no futuro?",
  "Quero ter filhos? Quantos?",
  "Qual é meu maior sonho de vida?",
  "Qual carreira ou profissão eu gostaria de seguir?",
  "Qual país eu mais quero conhecer?",
  "Como imagino nossa casa dos sonhos?",
  "Qual é meu maior objetivo para os próximos cinco anos?",
  "Qual é o carro dos meus sonhos?",
  "Qual hobby quero aprender no futuro?",
  "Qual conquista financeira mais desejo alcançar?",
  "Como imagino nossa aposentadoria?",
  "Qual cidade eu escolheria para viver juntos?",
  "Qual experiência eu gostaria que vivêssemos juntos pelo menos uma vez?",
  "Qual é meu maior objetivo profissional?",
  "Qual aventura eu gostaria de fazer com você?",
  "Qual sonho ainda não contei completamente para você?",
  "O que mais quero construir no nosso relacionamento?",
  "Como imagino um dia perfeito no futuro ao seu lado?",
  "O que espero que nunca mude entre nós?",

  // =========================
  // INTIMIDADE & CONEXÃO (81-100)
  // =========================
  "O que mais me faz sentir amado(a)?",
  "Qual demonstração de carinho eu mais gosto de receber?",
  "Qual é minha principal linguagem do amor?",
  "O que mais me atrai em você?",
  "Qual momento do dia gosto mais de passar com você?",
  "Qual gesto seu sempre melhora meu dia?",
  "Qual é meu jeito favorito de receber um beijo?",
  "O que mais fortalece nossa conexão?",
  "Qual é minha lembrança romântica favorita de nós dois?",
  "Qual momento simples me faz mais feliz ao seu lado?",
  "Como gosto de demonstrar carinho no dia a dia?",
  "Qual elogio mais gosto de receber?",
  "Qual pequena atitude sua me conquista sempre?",
  "O que considero indispensável em um relacionamento saudável?",
  "Qual momento nosso me faz sentir mais conectado(a) a você?",
  "O que eu mais valorizo entre nós?",
  "Qual surpresa romântica mais combina comigo?",
  "O que eu gostaria que fizéssemos mais vezes juntos?",
  "Qual momento me faz pensar: 'é essa pessoa que eu quero ao meu lado'?",
  "Se eu pudesse resumir nosso relacionamento em uma palavra, qual seria?"
];

// Fallbacks de Desejos da Batalha se o banco estiver vazio
const DEFAULT_LIVIA_WISHES = ["Receber cafuné", "Escolher o filme", "Receber massagem nos pés", "Preparar pipoca doce"];
const DEFAULT_GUSTAVO_WISHES = ["Escolher o lanche", "Lavar a louça hoje", "Beijo de cinema", "Receber massagem rápida"];



interface DbWish {
  id: string;
  userId: string;
  text: string;
  isUsed: boolean;
}

export default function GamesPage() {
  const { user, couple, refreshAuth, loading: authLoading } = useAuth();
  const [activeGame, setActiveGame] = useState<"menu" | "board" | "roleta" | "date" | "dados" | "truthOrDare" | "desejos" | "quiz" | "slots">("menu");
  const [dailyPrizes, setDailyPrizes] = useState<PrizeItem[]>([]);

  // Roulette States
  const [spinning, setSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState<PrizeItem | null>(null);
  const [showWinModal, setShowWinModal] = useState(false);
  const wheelControls = useAnimation();
  const pointerControls = useAnimation();

  // Date States
  const [dateResult, setDateResult] = useState<{ activity: string; food: string; location: string } | null>(null);
  const [rollingDate, setRollingDate] = useState(false);
  const [dateAccepted, setDateAccepted] = useState(false);

  // Dados States
  const [rollingDice, setRollingDice] = useState(false);
  const [diceAction, setDiceAction] = useState("???");
  const [dicePart, setDicePart] = useState("???");
  const [diceAccepted, setDiceAccepted] = useState(false);
  const [timerCount, setTimerCount] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Truth or Dare States
  const [todStep, setTodStep] = useState<"select_mode" | "select_type" | "card">("select_mode");
  const [todMode, setTodMode] = useState<"romantic" | "spicy">("romantic");
  const [todType, setTodType] = useState<"truth" | "dare">("truth");
  const [todCardContent, setTodCardContent] = useState<string | null>(null);
  const [todActionLoading, setTodActionLoading] = useState(false);
  const [todCompleted, setTodCompleted] = useState(false);

  // Batalha de Desejos States
  const [wishes, setWishes] = useState<DbWish[]>([]);
  const [newLiviaWish, setNewLiviaWish] = useState("");
  const [newGustavoWish, setNewGustavoWish] = useState("");
  const [wishesLoading, setWishesLoading] = useState(false);

  const [dueling, setDueling] = useState(false);
  const [duelWinner, setDuelWinner] = useState<"Livia" | "Gustavo" | null>(null);
  const [duelWinnerWish, setDuelWinnerWish] = useState("");
  const [duelWinnerWishId, setDuelWinnerWishId] = useState<string | null>(null);
  const [wishAccepted, setWishAccepted] = useState(false);
  const coinControls = useAnimation();

  // Quiz States
  const [quizQuestions, setQuizQuestions] = useState<string[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [quizAwarded, setQuizAwarded] = useState(false);



  useEffect(() => {
    setDailyPrizes(getDailyPrizes());
  }, []);

  // Timer para os Dados
  useEffect(() => {
    if (timerRunning) {
      timerRef.current = setInterval(() => {
        setTimerCount((prev) => {
          if (prev <= 1) {
            setTimerRunning(false);
            if (timerRef.current) clearInterval(timerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerRunning]);

  // Carrega desejos quando entra no jogo de desejos
  const fetchWishes = async () => {
    if (!couple) return;
    setWishesLoading(true);
    const res = await getWishesAction(couple.id);
    if (res.success && res.wishes) {
      setWishes(res.wishes as DbWish[]);
    }
    setWishesLoading(false);
  };

  useEffect(() => {
    if (activeGame === "desejos" && couple) {
      fetchWishes();
    }
  }, [activeGame, couple]);

  // Identificação robusta dos usuários do casal
  const getCoupleUsers = () => {
    if (!couple || !user) return { userLivia: null, userGustavo: null };
    
    const normalize = (str: string) => 
      str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

    const isLivia = normalize(user.name).includes("livia");
    const otherUser = (couple as any)?.users?.find((u: any) => u.id !== user.id) || null;

    if (isLivia) {
      return { userLivia: user, userGustavo: otherUser };
    } else {
      return { userLivia: otherUser, userGustavo: user };
    }
  };

  const { userLivia, userGustavo } = getCoupleUsers();

  // Check spin status
  const checkIfSpunToday = () => {
    if (!user || !user.lastSpinDate) return false;
    const spinDate = new Date(user.lastSpinDate);
    const today = new Date();
    return (
      spinDate.getDate() === today.getDate() &&
      spinDate.getMonth() === today.getMonth() &&
      spinDate.getFullYear() === today.getFullYear()
    );
  };
  const hasSpunToday = checkIfSpunToday();

  // 🎡 Spin Roulette Logic
  const handleSpin = async () => {
    if (spinning || !couple || !user || hasSpunToday || dailyPrizes.length === 0) return;
    setSpinning(true);
    setSpinResult(null);
    setShowWinModal(false);

    const randomIndex = Math.floor(Math.random() * dailyPrizes.length);
    const itemDegrees = 360 / dailyPrizes.length;
    const finalAngle = 1800 + (360 - randomIndex * itemDegrees);

    const pointerTicker = setInterval(() => {
      pointerControls.start({
        rotate: [0, -15, 5, 0],
        transition: { duration: 0.15 }
      });
    }, 120);

    await wheelControls.start({
      rotate: finalAngle,
      transition: { duration: 5, ease: [0.25, 0.1, 0.25, 1] },
    });

    clearInterval(pointerTicker);
    pointerControls.set({ rotate: 0 });

    const win = dailyPrizes[randomIndex];
    setSpinResult(win);

    await registerSpinAction(user.id);

    if (win.type === "xp") {
      await completeDailyChallengeAction(couple.id, win.value, 0);
    } else if (win.type === "coins") {
      await completeDailyChallengeAction(couple.id, 0, win.value, user.id);
    } else {
      const missionSlug = "roleta_" + win.text.replace(/\s+/g, "_").toLowerCase();
      await submitMissionForApprovalAction(couple.id, user.id, missionSlug, `[Roleta] ${win.text}`, 0, 0);
    }

    await refreshAuth();
    setShowWinModal(true);
    setSpinning(false);
  };

  // 🎰 Date Generator Logic
  const handleGenerateDate = () => {
    if (rollingDate) return;
    setRollingDate(true);
    setDateResult(null);
    setDateAccepted(false);

    let counter = 0;
    const interval = setInterval(() => {
      setDateResult({
        activity: DATE_ACTIVITIES[Math.floor(Math.random() * DATE_ACTIVITIES.length)],
        food: DATE_FOODS[Math.floor(Math.random() * DATE_FOODS.length)],
        location: DATE_LOCATIONS[Math.floor(Math.random() * DATE_LOCATIONS.length)],
      });
      counter++;
      if (counter > 10) {
        clearInterval(interval);
        setRollingDate(false);
      }
    }, 100);
  };

  const handleAcceptDate = async () => {
    if (!couple || !user || !dateResult || dateAccepted) return;

    const missionSlug = "date_" + dateResult.activity.replace(/\s+/g, "_").toLowerCase();
    const res = await submitMissionForApprovalAction(
      couple.id,
      user.id,
      missionSlug,
      `[Date Gerado] ${dateResult.activity} (${dateResult.food}) no(a) ${dateResult.location}`,
      150,
      50
    );

    if (res.success) {
      setDateAccepted(true);
      alert("Desafio de Date aceito! Vá para a aba Missões para aprovação posterior.");
    }
  };

  // 🎲 Dados Ousados Logic
  const handleRollDice = () => {
    if (rollingDice) return;
    setRollingDice(true);
    setDiceAccepted(false);
    setTimerRunning(false);
    setTimerCount(60);

    let count = 0;
    const interval = setInterval(() => {
      setDiceAction(DICE_ACTIONS[Math.floor(Math.random() * DICE_ACTIONS.length)]);
      setDicePart(DICE_PARTS[Math.floor(Math.random() * DICE_PARTS.length)]);
      count++;
      if (count > 12) {
        clearInterval(interval);
        setRollingDice(false);
      }
    }, 100);
  };

  const handleAcceptDice = async () => {
    if (!couple || !user || diceAccepted || diceAction === "???") return;

    const needsPrep = !(
      diceAction.endsWith("em") ||
      diceAction.endsWith("sobre") ||
      diceAction.endsWith("para") ||
      diceAction.endsWith("usando")
    );
    const preposition = needsPrep ? "no(a) " : "";

    const missionSlug = `dados_${diceAction.toLowerCase()}_${dicePart.toLowerCase()}`.replace(/\s+/g, "_");
    const res = await submitMissionForApprovalAction(
      couple.id,
      user.id,
      missionSlug,
      `[Dados] ${diceAction} ${preposition}${dicePart} por 1 min`,
      30,
      10
    );

    if (res.success) {
      setDiceAccepted(true);
      setTimerRunning(true);
    }
  };

  // 🃏 Truth or Dare Logic
  const handleDrawCard = () => {
    const list = todType === "truth" 
      ? TRUTH_OR_DARE_DATA[todMode].truths
      : TRUTH_OR_DARE_DATA[todMode].dares;
    
    const randomText = list[Math.floor(Math.random() * list.length)];
    setTodCardContent(randomText);
    setTodStep("card");
    setTodCompleted(false);
  };

  const handleAcceptDare = async () => {
    if (!couple || !user || !todCardContent || todCompleted || todType !== "dare") return;
    setTodActionLoading(true);

    const missionSlug = `desafio_${todCardContent.slice(0, 15).toLowerCase().replace(/\s+/g, "_")}`;
    const res = await submitMissionForApprovalAction(
      couple.id,
      user.id,
      missionSlug,
      `[Desafio] ${todCardContent}`,
      50,
      15
    );

    if (res.success) {
      setTodCompleted(true);
      alert("Desafio registrado nas Missões! Vá cumprir para receber XP e Moedas.");
    }
    setTodActionLoading(false);
  };

  const handleClaimTruth = async () => {
    if (!couple || !user || todCompleted || todType !== "truth") return;
    setTodActionLoading(true);

    const res = await completeDailyChallengeAction(couple.id, 20, 0);
    if (res.success) {
      setTodCompleted(true);
      await refreshAuth();
      alert("Pontos de Verdade creditados (+20 XP)!");
    }
    setTodActionLoading(false);
  };

  // ⚔️ Batalha de Desejos (Database) Logic
  const handleAddWish = async (userId: string, text: string) => {
    if (!couple || !text.trim() || wishesLoading) return;
    setWishesLoading(true);
    const res = await createWishAction(couple.id, userId, text.trim());
    if (res.success) {
      if (userId === userLivia?.id) setNewLiviaWish("");
      else setNewGustavoWish("");
      await fetchWishes();
    } else {
      alert("Erro ao adicionar desejo: " + res.error);
    }
    setWishesLoading(false);
  };

  const handleDeleteWish = async (wishId: string) => {
    if (wishesLoading) return;
    setWishesLoading(true);
    const res = await deleteWishAction(wishId);
    if (res.success) {
      await fetchWishes();
    }
    setWishesLoading(false);
  };

  const handleStartDuel = async () => {
    if (dueling || !couple || !userLivia || !userGustavo) return;

    // Filtra desejos de Lívia e Gustavo no banco
    const liviaPool = wishes.filter(w => w.userId === userLivia.id);
    const gustavoPool = wishes.filter(w => w.userId === userGustavo.id);

    // Seleciona um desejo aleatório ou usa fallbacks
    const randomLiviaWish = liviaPool.length > 0 
      ? liviaPool[Math.floor(Math.random() * liviaPool.length)]
      : { text: DEFAULT_LIVIA_WISHES[Math.floor(Math.random() * DEFAULT_LIVIA_WISHES.length)], id: null };

    const randomGustavoWish = gustavoPool.length > 0 
      ? gustavoPool[Math.floor(Math.random() * gustavoPool.length)]
      : { text: DEFAULT_GUSTAVO_WISHES[Math.floor(Math.random() * DEFAULT_GUSTAVO_WISHES.length)], id: null };

    setDueling(true);
    setDuelWinner(null);
    setWishAccepted(false);

    // Gira a moeda 5 vezes (1800 graus de rotação)
    const isLiviaWinner = Math.random() > 0.5;
    const finalRot = 1800 + (isLiviaWinner ? 0 : 180);

    await coinControls.start({
      rotateY: finalRot,
      transition: { duration: 3, ease: [0.15, 0.85, 0.45, 1] }
    });

    if (isLiviaWinner) {
      setDuelWinner("Livia");
      setDuelWinnerWish(randomLiviaWish.text);
      setDuelWinnerWishId(randomLiviaWish.id);
    } else {
      setDuelWinner("Gustavo");
      setDuelWinnerWish(randomGustavoWish.text);
      setDuelWinnerWishId(randomGustavoWish.id);
    }
    setDueling(false);
  };

  const handleAcceptWish = async () => {
    if (!couple || !user || !duelWinner || wishAccepted) return;

    const loserName = duelWinner === "Livia" ? "Gustavo" : "Livia";
    const missionSlug = `batalha_desejo_${duelWinner.toLowerCase()}_${Date.now()}`;
    
    const res = await submitMissionForApprovalAction(
      couple.id,
      user.id,
      missionSlug,
      `[Duelo de Desejos] Cumprir: "${duelWinnerWish}" (Ganhador: ${duelWinner} / Realiza: ${loserName})`,
      80,
      25
    );

    if (res.success) {
      setWishAccepted(true);
      // Se era um desejo personalizado cadastrado no banco, marca como usado
      if (duelWinnerWishId) {
        await markWishAsUsedAction(duelWinnerWishId);
        await fetchWishes();
      }
      alert("Desejo de duelo enviado para a aba de Missões!");
    }
  };

  // 🧠 Quiz do Casal Logic
  const handleStartQuiz = () => {
    const shuffled = [...QUIZ_QUESTIONS].sort(() => 0.5 - Math.random()).slice(0, 5);
    setQuizQuestions(shuffled);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizFinished(false);
    setShowAnswer(false);
    setQuizAwarded(false);
    setActiveGame("quiz");
  };

  const handleQuizAnswer = (correct: boolean) => {
    if (correct) {
      setQuizScore(prev => prev + 1);
    }
    setShowAnswer(false);

    if (quizIndex < quizQuestions.length - 1) {
      setQuizIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleClaimQuizReward = async () => {
    if (!couple || quizAwarded) return;
    const finalXp = quizScore * 20; 
    const res = await completeDailyChallengeAction(couple.id, finalXp, 0);
    if (res.success) {
      setQuizAwarded(true);
      await refreshAuth();
      alert(`Parabéns! Sintonia premiada: +${finalXp} XP creditados.`);
    }
  };



  if (authLoading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen bg-[var(--color-love-bg)]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--color-love-neon)]" />
      </div>
    );
  }

  if (!couple) return null;

  const wishesLivia = wishes.filter(w => w.userId === userLivia?.id);
  const wishesGustavo = wishes.filter(w => w.userId === userGustavo?.id);

  return (
    <main className="flex-1 p-6 max-w-4xl mx-auto w-full flex flex-col gap-8 pb-24 relative">
      
      {/* MENU PRINCIPAL DE MINI GAMES */}
      {activeGame === "menu" && (
        <>
          <header className="mt-4 text-center">
            <h1 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
              <Gamepad2 className="text-[var(--color-love-neon)]" />
              Salão de Jogos
            </h1>
            <p className="text-gray-400">Mini-games rápidos e sorteios divertidos para o casal.</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
            {/* JOGO EM DESTAQUE: Tabuleiro do Amor */}
            <GlassCard 
              onClick={() => setActiveGame("board")} 
              className="col-span-1 sm:col-span-2 flex flex-col md:flex-row items-center justify-between p-8 gap-6 cursor-pointer hover:scale-[1.01] transition-transform border-pink-500/40 shadow-[0_0_25px_rgba(244,63,94,0.3)] bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-transparent relative overflow-hidden" 
              glowColor="pink"
            >
              <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[var(--color-love-neon)] to-purple-600 flex items-center justify-center text-white shadow-lg shrink-0">
                  <Dices size={40} className="animate-bounce" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full bg-[var(--color-love-neon)] text-white shadow">
                    🔥 Jogo de Tabuleiro do Casal
                  </span>
                  <h2 className="text-2xl font-black text-white mt-1">Tabuleiro do Amor: Trilha da Sedução</h2>
                  <p className="text-xs text-gray-300 mt-1 max-w-lg leading-relaxed">
                    Jogo da Vida versão casal! Girem o dado 3D, avancem pelas 30 casas, tomem shots, tirem roupas e cumpram desafios até o clímax final! 🎲🍸
                  </p>
                </div>
              </div>
              <NeonButton variant="primary" className="py-4 px-8 text-sm shrink-0 whitespace-nowrap">
                Jogar Agora 🎲
              </NeonButton>
            </GlassCard>
            {/* 1. Roleta */}
            <GlassCard onClick={() => setActiveGame("roleta")} className="flex flex-col items-center justify-between p-8 text-center cursor-pointer hover:scale-[1.02] transition-transform animate-fade-in" glowColor="pink">
              <div className="w-16 h-16 rounded-full bg-[var(--color-love-neon)]/20 flex items-center justify-center mb-4">
                <Disc size={36} className="text-[var(--color-love-neon)]" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Roleta do Amor</h2>
              <p className="text-sm text-gray-400 mb-6">Gire a roleta e ganhe prêmios diários. Apenas 1 giro por dia!</p>
              <NeonButton variant="primary" className="w-full pointer-events-none">Jogar</NeonButton>
            </GlassCard>

            {/* 2. Gerador de Dates */}
            <GlassCard onClick={() => setActiveGame("date")} className="flex flex-col items-center justify-between p-8 text-center cursor-pointer hover:scale-[1.02] transition-transform" glowColor="purple">
              <div className="w-16 h-16 rounded-full bg-[var(--color-love-magic)]/20 flex items-center justify-center mb-4">
                <Shuffle size={36} className="text-[var(--color-love-magic)]" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Gerador de Dates</h2>
              <p className="text-sm text-gray-400 mb-6">Sorteie uma combinação aleatória de atividade, comida e local para hoje.</p>
              <NeonButton variant="accent" className="w-full pointer-events-none">Sortear</NeonButton>
            </GlassCard>

            {/* 3. Dados Ousados */}
            <GlassCard onClick={() => setActiveGame("dados")} className="flex flex-col items-center justify-between p-8 text-center cursor-pointer hover:scale-[1.02] transition-transform" glowColor="amber">
              <div className="w-16 h-16 rounded-full bg-amber-500/20 flex items-center justify-center mb-4">
                <Dices size={36} className="text-amber-500" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Dados Ousados</h2>
              <p className="text-sm text-gray-400 mb-6">Jogue os dados para sortear uma ação e uma parte do corpo com temporizador.</p>
              <NeonButton variant="primary" className="w-full pointer-events-none" style={{ backgroundColor: "#f59e0b", color: "#fff" }}>Jogar</NeonButton>
            </GlassCard>

            {/* 4. Verdade ou Consequência */}
            <GlassCard onClick={() => setActiveGame("truthOrDare")} className="flex flex-col items-center justify-between p-8 text-center cursor-pointer hover:scale-[1.02] transition-transform" glowColor="purple">
              <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mb-4">
                <HelpCircle size={36} className="text-cyan-400" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Verdade ou Desafio</h2>
              <p className="text-sm text-gray-400 mb-6">Cartas leves e quentes para revelar verdades ou realizar desafios sensuais.</p>
              <NeonButton variant="accent" className="w-full pointer-events-none" style={{ backgroundColor: "#06b6d4", color: "#fff" }}>Jogar</NeonButton>
            </GlassCard>

            {/* 5. Batalha de Desejos */}
            <GlassCard onClick={() => setActiveGame("desejos")} className="flex flex-col items-center justify-between p-8 text-center cursor-pointer hover:scale-[1.02] transition-transform" glowColor="pink">
              <div className="w-16 h-16 rounded-full bg-pink-500/20 flex items-center justify-center mb-4">
                <Swords size={36} className="text-pink-500" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Batalha de Desejos</h2>
              <p className="text-sm text-gray-400 mb-6">Cadastrem seus desejos na semana. O duelo sorteará um desejo aleatório de cada um e definirá o vencedor!</p>
              <NeonButton variant="primary" className="w-full pointer-events-none" style={{ backgroundColor: "#ec4899", color: "#fff" }}>Lutar</NeonButton>
            </GlassCard>

            {/* 6. Quiz do Casal */}
            <GlassCard onClick={handleStartQuiz} className="flex flex-col items-center justify-between p-8 text-center cursor-pointer hover:scale-[1.02] transition-transform" glowColor="purple">
              <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
                <BookOpen size={36} className="text-purple-500" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Quiz do Casal</h2>
              <p className="text-sm text-gray-400 mb-6">Responda perguntas sobre o outro e ganhe bônus de sintonia do amor.</p>
              <NeonButton variant="accent" className="w-full pointer-events-none" style={{ backgroundColor: "#8b5cf6", color: "#fff" }}>Começar</NeonButton>
            </GlassCard>


          </div>
        </>
      )}

      {/* GAME 0: TABULEIRO DO AMOR */}
      {activeGame === "board" && (
        <CoupleBoardGame 
          user={user} 
          couple={couple} 
          onClose={() => setActiveGame("menu")} 
          onRefreshAuth={refreshAuth} 
        />
      )}

      {/* GAME 1: ROLETA */}
      {activeGame === "roleta" && (
        <div className="flex flex-col items-center gap-6 mt-4">
          <header className="text-center w-full relative">
            <button onClick={() => { setActiveGame("menu"); setShowWinModal(false); }} className="absolute left-0 top-0 text-sm text-gray-400 hover:text-white underline cursor-pointer">Voltar</button>
            <h1 className="text-2xl font-bold flex items-center justify-center gap-2">🎡 Roleta do Amor</h1>
          </header>

          <div className="relative w-80 h-80 my-6 flex items-center justify-center">
            <motion.div 
              animate={pointerControls} 
              style={{ transformOrigin: "top center" }} 
              className="absolute -top-6 z-20 text-[var(--color-love-neon)] drop-shadow-[0_0_8px_rgba(244,63,94,0.6)]"
            >
              <ArrowDown size={36} className="fill-[var(--color-love-neon)] text-[var(--color-love-neon)]" />
            </motion.div>

            <motion.div 
              animate={wheelControls}
              className="w-full h-full rounded-full border-8 border-white/10 relative overflow-hidden shadow-[0_0_30px_rgba(244,63,94,0.3)]"
              style={{ 
                transformOrigin: "center",
                background: "conic-gradient(from 0deg, #be185d 0deg 45deg, #4c1d95 45deg 90deg, #be185d 90deg 135deg, #4c1d95 135deg 180deg, #be185d 180deg 225deg, #4c1d95 225deg 270deg, #be185d 270deg 315deg, #4c1d95 315deg 360deg)"
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="w-16 h-16 bg-white rounded-full border-4 border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.4)] flex items-center justify-center">
                  <Heart className="text-[var(--color-love-neon)] fill-[var(--color-love-neon)] animate-pulse" size={24} />
                </div>
              </div>
              
              {dailyPrizes.map((opt, i) => {
                const rotation = i * 45 + 22.5; 
                return (
                  <div key={i} className="absolute top-0 left-0 right-0 bottom-0 flex justify-center pointer-events-none" style={{ transform: `rotate(${rotation}deg)` }}>
                    <div className="absolute top-0 w-0.5 h-[50%] bg-black/20" style={{ transformOrigin: "bottom center", transform: "rotate(22.5deg)" }} />
                    <div className="absolute top-6 flex flex-col items-center">
                      <span className="text-[9px] font-black text-white uppercase tracking-wider select-none text-center h-24" style={{ writingMode: "vertical-rl", textShadow: "1px 1px 3px rgba(0,0,0,0.8)" }}>{opt.text}</span>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          <NeonButton onClick={handleSpin} disabled={spinning || hasSpunToday} className="px-8 py-4" variant={hasSpunToday ? "secondary" : "primary"}>
            {spinning ? "Girando..." : hasSpunToday ? "Amanhã tem mais! 🌟" : "Girar Roleta"}
          </NeonButton>

          {hasSpunToday && <p className="text-xs text-gray-400 mt-2">Você já rodou a roleta hoje. Volte amanhã!</p>}

          <AnimatePresence>
            {showWinModal && spinResult && (
              <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-md">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {[...Array(15)].map((_, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ y: "110vh", x: Math.random() * 100 + "vw", opacity: 1, scale: Math.random() * 0.5 + 0.5 }} 
                      animate={{ y: "-10vh", opacity: 0 }} 
                      transition={{ duration: Math.random() * 3 + 2, ease: "linear" }} 
                      className="absolute"
                    >
                      {spinResult.type === "hot" ? (
                        <Flame size={20} className="text-red-500 fill-red-500" />
                      ) : (
                        <Heart size={20} className="text-pink-500 fill-pink-500" />
                      )}
                    </motion.div>
                  ))}
                </div>
                <motion.div initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.3, opacity: 0 }} className="w-full max-w-sm">
                  <GlassCard className="p-8 text-center flex flex-col gap-6 relative" glowColor={spinResult.type === "hot" ? "purple" : "pink"}>
                    <button onClick={() => setShowWinModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer"><X size={20} /></button>
                    <div className="flex justify-center">
                      <motion.div animate={{ scale: [1, 1.2, 1] }} className={`w-20 h-20 rounded-full flex items-center justify-center border shadow-lg ${spinResult.type === "hot" ? "bg-red-500/10 border-red-500/40" : "bg-purple-500/10 border-purple-500/40"}`}>
                        {spinResult.type === "hot" ? <Flame className="text-red-500 fill-red-500" size={40} /> : <Sparkles className="text-[var(--color-love-neon)]" size={40} />}
                      </motion.div>
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">Prêmio Sorteado</span>
                      <h2 className={`text-3xl font-black mt-2 ${spinResult.type === "hot" ? "text-red-400" : "text-[var(--color-love-neon)]"}`}>{spinResult.text}</h2>
                    </div>
                    <p className="text-xs text-gray-300">
                      {spinResult.type === "xp" || spinResult.type === "coins" ? "Pontos creditados na carteira!" : "Registrado como missão pendente para validação."}
                    </p>
                    <NeonButton onClick={() => setShowWinModal(false)} className="w-full">Coletar</NeonButton>
                  </GlassCard>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* GAME 2: GERADOR DE DATES */}
      {activeGame === "date" && (
        <div className="flex flex-col items-center gap-6 mt-4">
          <header className="text-center w-full relative">
            <button onClick={() => { setActiveGame("menu"); setDateResult(null); }} className="absolute left-0 top-0 text-sm text-gray-400 hover:text-white underline cursor-pointer">Voltar</button>
            <h1 className="text-2xl font-bold flex items-center justify-center gap-2">🎰 Gerador de Dates</h1>
          </header>

          <GlassCard className="w-full max-w-lg flex flex-col gap-6 py-10 text-center" glowColor="purple">
            <div className="grid grid-cols-3 gap-2">
              <div className="flex flex-col gap-2 p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[9px] uppercase tracking-wider font-bold text-purple-400">Atividade</span>
                <p className="text-xs font-bold truncate text-gray-200">{dateResult ? dateResult.activity : "???"}</p>
              </div>
              <div className="flex flex-col gap-2 p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[9px] uppercase tracking-wider font-bold text-cyan-400">Cardápio</span>
                <p className="text-xs font-bold truncate text-gray-200">{dateResult ? dateResult.food : "???"}</p>
              </div>
              <div className="flex flex-col gap-2 p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[9px] uppercase tracking-wider font-bold text-pink-400">Local</span>
                <p className="text-xs font-bold truncate text-gray-200">{dateResult ? dateResult.location : "???"}</p>
              </div>
            </div>

            <NeonButton variant="accent" onClick={handleGenerateDate} disabled={rollingDate} className="w-full py-4 mt-4 flex items-center justify-center gap-2">
              <Shuffle size={20} />
              {rollingDate ? "Sorteando..." : "Gerar Encontro"}
            </NeonButton>
          </GlassCard>

          {dateResult && !rollingDate && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-md bg-white/5 p-6 rounded-xl border border-white/10 flex flex-col gap-4">
              <div>
                <h3 className="font-bold text-md text-white mb-2">💘 Proposta de Encontro</h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Hoje vocês vão fazer um(a) <strong className="text-[var(--color-love-magic)]">{dateResult.activity}</strong> comendo <strong className="text-cyan-400">{dateResult.food}</strong>, e tudo isso vai rolar <strong className="text-[var(--color-love-neon)]">{dateResult.location}</strong>!
                </p>
              </div>
              <NeonButton variant={dateAccepted ? "secondary" : "primary"} disabled={dateAccepted} onClick={handleAcceptDate} className="w-full text-xs">
                {dateAccepted ? "Desafio de Date Aceito! 💌" : "Aceitar Desafio de Date (+150 XP / +50 Coins)"}
              </NeonButton>
            </motion.div>
          )}
        </div>
      )}

      {/* GAME 3: DADOS OUSADOS */}
      {activeGame === "dados" && (
        <div className="flex flex-col items-center gap-6 mt-4">
          <header className="text-center w-full relative">
            <button onClick={() => { setActiveGame("menu"); }} className="absolute left-0 top-0 text-sm text-gray-400 hover:text-white underline cursor-pointer">Voltar</button>
            <h1 className="text-2xl font-bold flex items-center justify-center gap-2">
              <Dices className="text-amber-500" />
              Dados Ousados
            </h1>
          </header>

          <div className="flex gap-4 my-6 justify-center w-full max-w-sm">
            <div className="w-36 h-36 bg-gradient-to-tr from-amber-600 to-yellow-400 border border-white/20 rounded-2xl flex flex-col items-center justify-center p-3 text-center shadow-[0_0_20px_rgba(245,158,11,0.2)]">
              <span className="text-[10px] uppercase font-black tracking-wider text-black/60 mb-2">Ação</span>
              <p className="text-md font-extrabold text-black leading-tight">{diceAction}</p>
            </div>
            <div className="w-36 h-36 bg-gradient-to-tr from-yellow-500 to-amber-300 border border-white/20 rounded-2xl flex flex-col items-center justify-center p-3 text-center shadow-[0_0_20px_rgba(245,158,11,0.2)]">
              <span className="text-[10px] uppercase font-black tracking-wider text-black/60 mb-2">Parte do Corpo</span>
              <p className="text-md font-extrabold text-black leading-tight">{dicePart}</p>
            </div>
          </div>

          <NeonButton onClick={handleRollDice} disabled={rollingDice} className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold" style={{ backgroundColor: "#f59e0b" }}>
            {rollingDice ? "Girando..." : "Jogar Dados"}
          </NeonButton>

          {diceAction !== "???" && !rollingDice && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-sm text-center flex flex-col gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl">
              <p className="text-sm font-bold text-gray-200">
                👉 Desafio: <strong>{diceAction}</strong>{" "}
                {!(
                  diceAction.endsWith("em") ||
                  diceAction.endsWith("sobre") ||
                  diceAction.endsWith("para") ||
                  diceAction.endsWith("usando")
                ) && "no(a) "}
                <strong>{dicePart}</strong>!
              </p>
              
              <div className="flex flex-col items-center gap-2 bg-black/30 p-4 rounded-xl border border-white/5">
                <span className="text-[10px] font-bold text-gray-400 uppercase">Tempo Restante</span>
                <span className="text-3xl font-black text-amber-400">{timerCount}s</span>
                
                <div className="flex gap-2 mt-2">
                  <button onClick={() => setTimerRunning(!timerRunning)} className="px-3 py-1 bg-white/10 hover:bg-white/20 text-xs rounded-lg font-bold flex items-center gap-1 cursor-pointer">
                    {timerRunning ? <Pause size={12}/> : <Play size={12}/>}
                    {timerRunning ? "Pausar" : "Iniciar"}
                  </button>
                  <button onClick={() => { setTimerRunning(false); setTimerCount(60); }} className="px-3 py-1 bg-white/10 hover:bg-white/20 text-xs rounded-lg font-bold flex items-center gap-1 cursor-pointer">
                    <RotateCcw size={12}/> Reiniciar
                  </button>
                </div>
              </div>

              <NeonButton variant={diceAccepted ? "secondary" : "primary"} disabled={diceAccepted} onClick={handleAcceptDice} className="w-full py-3" style={{ backgroundColor: diceAccepted ? "" : "#f59e0b" }}>
                {diceAccepted ? "Desafio Aceito! 💘" : "Aceitar Desafio (+30 XP / +10 Coins)"}
              </NeonButton>
            </motion.div>
          )}
        </div>
      )}

      {/* GAME 4: VERDADE OU DESAFIO */}
      {activeGame === "truthOrDare" && (
        <div className="flex flex-col items-center gap-6 mt-4">
          <header className="text-center w-full relative">
            <button onClick={() => { setActiveGame("menu"); setTodStep("select_mode"); setTodCardContent(null); }} className="absolute left-0 top-0 text-sm text-gray-400 hover:text-white underline cursor-pointer">Voltar</button>
            <h1 className="text-2xl font-bold flex items-center justify-center gap-2">🃏 Verdade ou Desafio</h1>
          </header>

          {todStep === "select_mode" && (
            <div className="flex flex-col gap-4 w-full max-w-sm mt-4">
              <h2 className="text-lg font-bold text-center">Escolha a intensidade:</h2>
              <GlassCard onClick={() => { setTodMode("romantic"); setTodStep("select_type"); }} className="flex flex-col items-center p-6 cursor-pointer hover:scale-[1.02] transition-transform text-center" glowColor="pink">
                <Heart size={36} className="text-pink-400 fill-pink-400/20 mb-2" />
                <h3 className="font-bold text-lg">Modo Romântico (Leve)</h3>
                <p className="text-xs text-gray-400">Perguntas de intimidade emocional e carinhos leves.</p>
              </GlassCard>

              <GlassCard onClick={() => { setTodMode("spicy"); setTodStep("select_type"); }} className="flex flex-col items-center p-6 cursor-pointer hover:scale-[1.02] transition-transform text-center animate-pulse" glowColor="purple">
                <Flame size={36} className="text-purple-400 fill-purple-400/20 mb-2" />
                <h3 className="font-bold text-lg text-purple-400">Modo Picante (Quente)</h3>
                <p className="text-xs text-gray-400">Perguntas ousadas e desafios intensos.</p>
              </GlassCard>
            </div>
          )}

          {todStep === "select_type" && (
            <div className="flex flex-col gap-4 w-full max-w-sm mt-4 text-center">
              <button onClick={() => setTodStep("select_mode")} className="text-xs text-gray-400 underline self-center mb-2 cursor-pointer">Voltar para modos</button>
              <h2 className="text-lg font-bold">O que você escolhe?</h2>

              <div className="grid grid-cols-2 gap-4">
                <GlassCard onClick={() => { setTodType("truth"); handleDrawCard(); }} className="p-6 cursor-pointer hover:scale-[1.02] transition-transform flex flex-col items-center" glowColor="cyan">
                  <HelpCircle size={32} className="text-cyan-400 mb-2" />
                  <span className="font-bold text-md text-cyan-400">Verdade</span>
                </GlassCard>

                <GlassCard onClick={() => { setTodType("dare"); handleDrawCard(); }} className="p-6 cursor-pointer hover:scale-[1.02] transition-transform flex flex-col items-center" glowColor="pink">
                  <Flame size={32} className="text-pink-400 mb-2" />
                  <span className="font-bold text-md text-pink-400">Desafio</span>
                </GlassCard>
              </div>
            </div>
          )}

          {todStep === "card" && todCardContent && (
            <motion.div initial={{ rotateY: 90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="w-full max-w-md mt-4">
              <GlassCard className="p-8 text-center flex flex-col gap-6 relative" glowColor={todType === "dare" ? "pink" : "cyan"}>
                <button onClick={() => setTodStep("select_type")} className="text-xs text-gray-400 underline absolute top-4 left-4 cursor-pointer">Voltar</button>

                <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded bg-black/40 self-center ${todType === "dare" ? "text-pink-400" : "text-cyan-400"}`}>
                  {todType === "truth" ? "Verdade" : "Desafio"} ({todMode === "spicy" ? "Picante" : "Romântico"})
                </span>

                <p className="text-lg font-bold text-white leading-relaxed px-2">"{todCardContent}"</p>

                {todType === "dare" ? (
                  <NeonButton variant={todCompleted ? "secondary" : "primary"} disabled={todCompleted || todActionLoading} onClick={handleAcceptDare} className="w-full" style={{ backgroundColor: todCompleted ? "" : "#db2777" }}>
                    {todCompleted ? "Desafio Enviado para Validação! 💌" : "Aceitar Desafio (+50 XP / +15 Coins)"}
                  </NeonButton>
                ) : (
                  <NeonButton variant={todCompleted ? "secondary" : "primary"} disabled={todCompleted || todActionLoading} onClick={handleClaimTruth} className="w-full" style={{ backgroundColor: todCompleted ? "" : "#0891b2" }}>
                    {todCompleted ? "Pontos Resgatados! 🪙" : "Marcar como Respondido (+20 XP)"}
                  </NeonButton>
                )}
              </GlassCard>
            </motion.div>
          )}
        </div>
      )}

      {/* GAME 5: BATALHA DE DESEJOS (DATABASE) */}
      {activeGame === "desejos" && (userLivia || userGustavo) && (
        <div className="flex flex-col items-center gap-6 mt-4">
          <header className="text-center w-full relative">
            <button onClick={() => { setActiveGame("menu"); setDuelWinner(null); }} className="absolute left-0 top-0 text-sm text-gray-400 hover:text-white underline cursor-pointer">Voltar</button>
            <h1 className="text-2xl font-bold flex items-center justify-center gap-2">
              <Swords className="text-pink-500 animate-pulse" />
              Batalha de Desejos
            </h1>
            <p className="text-xs text-gray-400">Cadastrem desejos. O duelo sorteará um desejo surpresa de cada um!</p>
          </header>

          {/* Área de Cadastro de Desejos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-2">
            
            {/* LADO LIVIA */}
            <GlassCard className="flex flex-col gap-4 p-4 relative" glowColor="pink">
              <h3 className="text-md font-bold text-pink-400 flex justify-between items-center">
                <span className="flex items-center gap-1">
                  <User size={18} className="text-pink-400" />
                  Desejos de Lívia
                </span>
                <span className="text-xs bg-pink-500/20 px-2 py-0.5 rounded-full text-white font-bold">{wishesLivia.length}</span>
              </h3>

              {user?.id === userLivia?.id ? (
                <>
                  {/* Formulário de Lívia */}
                  <form onSubmit={(e) => { e.preventDefault(); handleAddWish(userLivia.id, newLiviaWish); }} className="flex gap-2">
                    <input 
                      type="text"
                      placeholder="Ex: Receber massagem nas costas..."
                      value={newLiviaWish}
                      onChange={(e) => setNewLiviaWish(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-[var(--color-love-neon)] text-xs"
                    />
                    <button type="submit" disabled={wishesLoading} className="w-8 h-8 rounded-lg bg-pink-500 text-white flex items-center justify-center hover:scale-105 transition-transform cursor-pointer">
                      <Plus size={16} />
                    </button>
                  </form>

                  {/* Lista de Lívia */}
                  <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
                    {wishesLivia.length === 0 ? (
                      <p className="text-[10px] text-gray-500 italic">Nenhum desejo cadastrado (usando padrões).</p>
                    ) : (
                      wishesLivia.map((wish) => (
                        <div key={wish.id} className="flex justify-between items-center bg-white/5 p-2 rounded-lg border border-white/5 text-xs text-gray-200">
                          <span className="truncate max-w-[200px]">{wish.text}</span>
                          <button onClick={() => handleDeleteWish(wish.id)} className="text-gray-500 hover:text-red-400 transition-colors cursor-pointer">
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </>
              ) : (
                /* Lista Oculta de Lívia para o parceiro */
                <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
                  {wishesLivia.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-6 bg-white/5 border border-dashed border-white/10 rounded-xl text-center">
                      <Lock size={20} className="text-pink-400/50 mb-1" />
                      <p className="text-[10px] text-gray-500 italic">Nenhum desejo cadastrado.</p>
                    </div>
                  ) : (
                    wishesLivia.map((wish, index) => (
                      <div key={wish.id} className="flex items-center gap-2 bg-white/5 p-2 rounded-lg border border-white/5 text-xs text-pink-400/70 italic">
                        <Lock size={12} className="text-pink-400/50" />
                        <span>Desejo Oculto #{index + 1} 🤫</span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </GlassCard>

            {/* LADO GUSTAVO */}
            <GlassCard className="flex flex-col gap-4 p-4 relative" glowColor="purple">
              <h3 className="text-md font-bold text-purple-400 flex justify-between items-center">
                <span className="flex items-center gap-1">
                  <User size={18} className="text-purple-400" />
                  Desejos de Gustavo
                </span>
                <span className="text-xs bg-purple-500/20 px-2 py-0.5 rounded-full text-white font-bold">{wishesGustavo.length}</span>
              </h3>

              {user?.id === userGustavo?.id ? (
                <>
                  {/* Formulário de Gustavo */}
                  <form onSubmit={(e) => { e.preventDefault(); handleAddWish(userGustavo.id, newGustavoWish); }} className="flex gap-2">
                    <input 
                      type="text"
                      placeholder="Ex: Escolher o lanche..."
                      value={newGustavoWish}
                      onChange={(e) => setNewGustavoWish(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-[var(--color-love-magic)] text-xs"
                    />
                    <button type="submit" disabled={wishesLoading} className="w-8 h-8 rounded-lg bg-purple-500 text-white flex items-center justify-center hover:scale-105 transition-transform cursor-pointer">
                      <Plus size={16} />
                    </button>
                  </form>

                  {/* Lista de Gustavo */}
                  <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
                    {wishesGustavo.length === 0 ? (
                      <p className="text-[10px] text-gray-500 italic">Nenhum desejo cadastrado (usando padrões).</p>
                    ) : (
                      wishesGustavo.map((wish) => (
                        <div key={wish.id} className="flex justify-between items-center bg-white/5 p-2 rounded-lg border border-white/5 text-xs text-gray-200">
                          <span className="truncate max-w-[200px]">{wish.text}</span>
                          <button onClick={() => handleDeleteWish(wish.id)} className="text-gray-500 hover:text-red-400 transition-colors cursor-pointer">
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </>
              ) : (
                /* Lista Oculta de Gustavo para o parceiro */
                <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
                  {wishesGustavo.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-6 bg-white/5 border border-dashed border-white/10 rounded-xl text-center">
                      <Lock size={20} className="text-purple-400/50 mb-1" />
                      <p className="text-[10px] text-gray-500 italic">Nenhum desejo cadastrado.</p>
                    </div>
                  ) : (
                    wishesGustavo.map((wish, index) => (
                      <div key={wish.id} className="flex items-center gap-2 bg-white/5 p-2 rounded-lg border border-white/5 text-xs text-purple-400/70 italic">
                        <Lock size={12} className="text-purple-400/50" />
                        <span>Desejo Oculto #{index + 1} 🤫</span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </GlassCard>

          </div>

          {/* Área de Batalha (Moeda 3D) */}
          <div className="w-full max-w-sm flex flex-col items-center gap-6 mt-4">
            
            <div className="w-28 h-28 relative" style={{ perspective: 1000 }}>
              <motion.div 
                animate={coinControls}
                style={{ transformStyle: "preserve-3d" }}
                className="w-full h-full rounded-full border-4 border-yellow-500 bg-gradient-to-tr from-yellow-600 to-yellow-300 flex items-center justify-center shadow-[0_0_20px_rgba(234,179,8,0.4)] absolute"
              >
                {/* Lado A: Livia (Cara) */}
                <div className="absolute inset-0 flex items-center justify-center backface-hidden font-black text-black text-lg">LV</div>
                {/* Lado B: Gustavo (Coroa) */}
                <div className="absolute inset-0 flex items-center justify-center font-black text-black text-lg" style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}>GT</div>
              </motion.div>
            </div>

            <NeonButton onClick={handleStartDuel} disabled={dueling || wishesLoading} className="w-full py-4" style={{ backgroundColor: "#ec4899" }}>
              {dueling ? "Batalhando..." : "Iniciar Moeda da Batalha!"}
            </NeonButton>

            {duelWinner && (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full text-center p-6 bg-white/5 rounded-2xl border border-white/10 flex flex-col gap-4">
                <h3 className="text-xl font-bold text-yellow-400 flex items-center justify-center gap-2">
                  <Trophy size={20} className="text-yellow-400 animate-bounce" />
                  Vencedor: {duelWinner}!
                </h3>
                <div className="text-sm text-gray-300 px-2 leading-relaxed">
                  O desejo sorteado foi: <br/>
                  <strong className="text-white text-md">"{duelWinnerWish}"</strong> <br/>
                  <span className="text-[10px] text-gray-400 mt-1 block">O parceiro perdedor deve cumprir essa tarefa!</span>
                </div>

                <NeonButton variant={wishAccepted ? "secondary" : "primary"} disabled={wishAccepted} onClick={handleAcceptWish} className="w-full py-3" style={{ backgroundColor: wishAccepted ? "" : "#ec4899" }}>
                  {wishAccepted ? "Desejo Enviado para Missões! 💌" : "Enviar Desejo para Validação (+80 XP / +25 Coins)"}
                </NeonButton>
              </motion.div>
            )}

          </div>
        </div>
      )}

      {/* GAME 6: QUIZ DO CASAL */}
      {activeGame === "quiz" && (
        <div className="flex flex-col items-center gap-6 mt-4">
          <header className="text-center w-full relative">
            <button onClick={() => { setActiveGame("menu"); setQuizFinished(false); }} className="absolute left-0 top-0 text-sm text-gray-400 hover:text-white underline cursor-pointer">Voltar</button>
            <h1 className="text-2xl font-bold flex items-center justify-center gap-2">🧠 Quiz do Casal</h1>
            <p className="text-xs text-gray-400">Testem a sintonia de vocês respondendo as perguntas.</p>
          </header>

          {!quizFinished && quizQuestions.length > 0 && (
            <GlassCard className="w-full max-w-md p-8 flex flex-col gap-6 text-center" glowColor="purple">
              <div>
                <span className="text-[10px] font-black uppercase text-purple-400 tracking-wider">Pergunta {quizIndex + 1} de {quizQuestions.length}</span>
                <h2 className="text-xl font-bold text-white mt-3 leading-relaxed">
                  "{quizQuestions[quizIndex]}"
                </h2>
              </div>

              {!showAnswer ? (
                <NeonButton onClick={() => setShowAnswer(true)} className="w-full py-3" style={{ backgroundColor: "#8b5cf6" }}>
                  Revelar Pergunta / Comparar Resposta
                </NeonButton>
              ) : (
                <div className="flex flex-col gap-4 w-full">
                  <p className="text-xs text-gray-400">Vocês responderam a mesma coisa ou entraram em acordo?</p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => handleQuizAnswer(true)} className="py-3 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30 rounded-xl font-bold transition-all cursor-pointer">
                      Acertamos! ✅
                    </button>
                    <button onClick={() => handleQuizAnswer(false)} className="py-3 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 rounded-xl font-bold transition-all cursor-pointer">
                      Erramos! ❌
                    </button>
                  </div>
                </div>
              )}
            </GlassCard>
          )}

          {quizFinished && (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full max-w-md">
              <GlassCard className="p-8 text-center flex flex-col gap-6" glowColor="pink">
                <div className="flex justify-center">
                  <Heart size={48} className="text-pink-500 fill-pink-500 animate-bounce mb-2" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-white">Fim do Quiz!</h2>
                  <p className="text-sm text-gray-400 mt-2">Sintonia final do casal:</p>
                  <p className="text-4xl font-black text-[var(--color-love-neon)] mt-1">{quizScore} / {quizQuestions.length} Acertos</p>
                </div>

                <p className="text-xs text-gray-300">
                  {quizScore >= 4 
                    ? "Sintonia Perfeita! Vocês realmente se conhecem como a palma da mão! 💕" 
                    : quizScore >= 2 
                    ? "Boa sintonia! Mas sempre há detalhes novos para descobrir. 🥂" 
                    : "Hora de conversar um pouco mais e fazer novas revelações! 💬"}
                </p>

                <div className="flex flex-col gap-3">
                  <NeonButton 
                    variant={quizAwarded ? "secondary" : "primary"}
                    disabled={quizAwarded}
                    onClick={handleClaimQuizReward}
                    className="w-full py-3"
                  >
                    {quizAwarded ? "Prêmio Resgatado! 🪙" : `Coletar Recompensa (+${quizScore * 20} XP)`}
                  </NeonButton>
                  
                  <NeonButton variant="secondary" onClick={handleStartQuiz} className="w-full py-3">
                    Jogar Novamente
                  </NeonButton>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </div>
      )}



    </main>
  );
}
