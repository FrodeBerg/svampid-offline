import kantarellImg from '../assets/mushrooms/kantarell.png';
import trattkantarellImg from '../assets/mushrooms/trattkantarell.png';
import karljohanImg from '../assets/mushrooms/karljohansvamp.png';
import brunsoppImg from '../assets/mushrooms/brunsopp.png';
import ostronmusslingImg from '../assets/mushrooms/ostronmussling.png';

import vitFlugsvampImg from '../assets/mushrooms/vitflugsvamp.png';
import rodFlugsvampImg from '../assets/mushrooms/rodflugsvamp.png';
import brunFlugsvampImg from '../assets/mushrooms/brunflugsvamp.png';
import stenmurklaImg from '../assets/mushrooms/stenmurkla.png';
import giftkremlaImg from '../assets/mushrooms/giftkremla.png';
import embeddings from '../tensorflow/embeddings.json';


export interface Mushroom {
  id: string;
  name: string;
  latinName: string;
  image: string;
  edible: boolean;
  description: string;
  color: string;
  capShape: string;
  habitat: string;
  warning?: string;
  embedding: number[];
}

export const mushrooms: Mushroom[] = [
  {
    id: "kantarell",
    name: "Kantarell",
    latinName: "Cantharellus cibarius",
    image: kantarellImg,
    edible: true,
    description:
      "Gul–orange och fast i köttet, ofta med en svag fruktig doft (många tycker aprikos). Hatten är oregelbunden med vågiga kanter och blir ofta lite trattformad. Undersidan har trubbiga åsar/veck (inte tunna skivor) som gafflar sig och löper ner en bit på foten. Känns seg och kompakt – smular inte lätt.",
    color: "Gul till gulorange",
    capShape:
      "Oregelbunden, vågig hatt som ofta blir trattformad. Undersida: åsar/veck (gafflar sig), inte skivor.",
    habitat:
      "Barr- och lövskog, ofta i mossa nära gran/tall/björk. Vanlig juli–oktober.",
    embedding: embeddings.chanterelle,
  },
  {
    id: "trattkantarell",
    name: "Trattkantarell",
    latinName: "Craterellus tubaeformis",
    image: trattkantarellImg,
    edible: true,
    description:
      "Liten, tunn och tydligt trattformad svamp som ofta växer i stora mängder. Hatten är brungul till gråbrun och foten är gul och ofta ihålig. Undersidan har veck/åsar (inte skivor) som fortsätter ner på foten. Känns lätt och spänstig snarare än köttig.",
    color: "Brungrå/brungul hatt, gul fot",
    capShape:
      "Tydlig tratt med tunn hatt. Fot ofta gul och ihålig. Undersida: veck/åsar, inte skivor.",
    habitat:
      "Fuktig barrskog, mossiga sänkor och granmark; ofta i stora grupper. September–november.",
    embedding: embeddings.winter_chanterelle,
  },
  {
    id: "karljohan",
    name: "Karljohan (Stensopp)",
    latinName: "Boletus edulis",
    image: karljohanImg,
    edible: true,
    description:
      "Kraftig sopp med brun, ofta sammetslen hatt och tjock fot. Under hatten finns porer (som en svampig dyna), inte skivor — först vita/ljusa, senare mer gulgröna. Foten är ofta ljus och kan ha ett fint nätmönster nära toppen. Känns tung och fast, som en 'rejäl' svamp i handen.",
    color: "Brun hatt, vit till ljusbrun fot",
    capShape:
      "Välvd, kraftig hatt. Undersida: porer (inte skivor), vita → gulare med ålder. Fot ofta med nätmönster.",
    habitat:
      "Barr- och lövskog sommar–höst; ofta nära gran/tall och ibland bok/ek beroende på plats.",
    embedding: embeddings.penny_bun,
  },
  {
    id: "brunsopp",
    name: "Brunsopp",
    latinName: "Imleria badia",
    image: brunsoppImg,
    edible: true,
    description:
      "Mörkbrun sopp med porer under hatten (inte skivor). Hatten kan bli lite hal/glansig i fuktigt väder. Porerna är gula och kan få blåton vid tryck eller skada. Foten är oftast slät utan tydligt nätmönster. Känns relativt fast men mindre 'klossig' än karljohan.",
    color: "Mörkbrun hatt, gulaktiga porer",
    capShape:
      "Välvd till plattare hatt. Undersida: porer (gula), kan blåna vid tryck. Fot oftast slät.",
    habitat:
      "Barrskog, särskilt vid gran; ofta juli–oktober och kan stå i små grupper.",
    embedding: embeddings.bay_bolete,
  },
  {
    id: "ostronmussling",
    name: "Ostronmussling",
    latinName: "Pleurotus ostreatus",
    image: ostronmusslingImg,
    edible: true,
    description:
      "Växer nästan alltid i klasar på döda eller döende lövträd. Hatten är grå till blågrå och formad som en solfjäder/ostronskal. Skivorna är ljusa, täta och löper tydligt ner på en kort sidställd fot (eller ingen tydlig fot alls). Känns seg och fast, inte spröd.",
    color: "Grå till blågrå",
    capShape:
      "Solfjäder-/musselformad hatt. Skivor täta och nedlöpande. Fot kort, sidställd eller saknas.",
    habitat:
      "På döda lövträd (stammar, stubbar, grenar), främst höst–vinter när det är svalt.",
    embedding: embeddings.oyster_mushroom,
  },
  {
    id: "vit_flugsvamp",
    name: "Vit flugsvamp",
    latinName: "Amanita virosa",
    image: vitFlugsvampImg,
    edible: false,
    description:
      "Extremt giftig och kan vara dödlig. Helt vit svamp med vita skivor, ofta en ring på foten och en säck/strumpa (volva) vid fotbasen — det är ett av de viktigaste varningstecknen. Ser ofta 'ren' och oskyldig ut men är en av de farligaste svamparna i Sverige.",
    color: "Helt vit (hatt, skivor och fot)",
    capShape:
      "Klockformad som ung, senare mer utbredd. Skivor vita. Fot ofta med ring och tydlig volva vid basen.",
    habitat:
      "Barr- och lövskog sommar–höst; kan stå ensam eller i små grupper.",
    embedding: embeddings.destroying_angel,
  },
  {
    id: "rod_flugsvamp",
    name: "Röd flugsvamp",
    latinName: "Amanita muscaria",
    image: rodFlugsvampImg,
    edible: false,
    description:
      "Giftig. Ofta röd/orange hatt med vita vårtor (prickar), men prickarna kan regna bort på äldre exemplar. Har vita skivor och ring på foten, samt ofta en knölig bas. Den tydliga kontrasten mellan röd hatt och vita detaljer är vanligtvis starkt igenkännbar.",
    color: "Röd/orange hatt med vita vårtor, vit fot",
    capShape:
      "Halvklotformad som ung, senare plattare. Skivor vita. Fot med ring och ofta knölig bas.",
    habitat:
      "Barr- och björkskog sensommar–höst; ofta nära björk/gran/tall.",
    embedding: embeddings.fly_agaric,
  },
  {
    id: "brun_flugsvamp",
    name: "Brun flugsvamp",
    latinName: "Amanita pantherina",
    image: brunFlugsvampImg,
    edible: false,
    description:
      "Mycket giftig. Brun hatt med vita vårtor och vita skivor, ofta med ring på foten och en tydligt knölig bas/volva-zon. Den kan se 'diskret' ut i skogen och förväxlas av ovana med andra bruna svampar — därför viktig att känna igen ring + knöl vid basen.",
    color: "Brun hatt med vita vårtor",
    capShape:
      "Välvd till plattare hatt. Skivor vita. Fot med ring samt tydlig knölig bas/volva-zon.",
    habitat:
      "Löv- och barrskog sommar–höst; ibland ensam, ibland i små grupper.",
    embedding: embeddings.panthercap,
  },
  {
    id: "stenmurkla",
    name: "Stenmurkla",
    latinName: "Gyromitra esculenta",
    image: stenmurklaImg,
    edible: false,
    description:
      "Mycket giftig och kan vara farlig även efter tillagning. Hatten ser ut som en mörkbrun, oregelbunden 'hjärna' med djupa veck och bucklor. Växer ofta tidigt på våren i sandig tallskog. Känns lätt och ihålig jämfört med många andra svampar.",
    color: "Mörkbrun till kastanjebrun, hjärnlik",
    capShape:
      "Oregelbunden, kraftigt veckad/”hjärnlik” hatt. Fot ljus och ofta ihålig.",
    habitat:
      "Sandig barrskog (ofta tallskog) på våren; gärna nära öppna sandiga partier/stigar.",
    embedding: embeddings.false_morel,
  },
  {
    id: "giftkremla",
    name: "Giftkremla",
    latinName: "Russula emetica",
    image: giftkremlaImg,
    edible: false,
    description:
      "Ger kraftiga magbesvär. Har röd hatt, vita skivor och vit fot. Känns väldigt spröd — fot och skivor kan gå av som krita när man böjer dem. Kremlor är en svår grupp att artbestämma, men kombinationen röd hatt + vit spröd svamp bör behandlas som risk om man är osäker.",
    color: "Röd hatt, vit fot och vita skivor",
    capShape:
      "Platt till svagt välvd hatt. Skivor vita och spröda. Fot vit och bryts lätt.",
    habitat:
      "Fuktig barrskog sommar–höst; ofta i mossiga partier.",
    embedding: embeddings.the_sickener,
  },
];
