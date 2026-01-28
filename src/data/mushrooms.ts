import kantarellImg from '@/assets/mushrooms/kantarell.jpg';
import karljohanssvampImg from '@/assets/mushrooms/karljohanssvamp.jpg';
import trattkantarellImg from '@/assets/mushrooms/trattkantarell.jpg';
import flugsvampImg from '@/assets/mushrooms/flugsvamp.jpg';
import champinjonImg from '@/assets/mushrooms/champinjon.jpg';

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
}

export const mushrooms: Mushroom[] = [
  {
    id: 'kantarell',
    name: 'Kantarell',
    latinName: 'Cantharellus cibarius',
    image: kantarellImg,
    edible: true,
    description: 'En av Sveriges mest populära matsvampar. Kantarellen har en mild, fruktig smak och aromatisk doft som påminner om aprikos.',
    color: 'Gul till orange, ibland nästan vit',
    capShape: 'Trattformad med vågiga kanter, 3-10 cm bred',
    habitat: 'Växer i barr- och lövskog, ofta nära björk, gran och tall. Förekommer från juli till oktober.',
  },
  {
    id: 'karljohanssvamp',
    name: 'Karljohanssvamp',
    latinName: 'Boletus edulis',
    image: karljohanssvampImg,
    edible: true,
    description: 'En av de mest uppskattade matsvamparna i världen. Karljohanssvampen har en mild, nötaktig smak och fast konsistens.',
    color: 'Brun hatt, vit till gulgrön rör undersida, vit till ljusbrun fot',
    capShape: 'Halvklotformad till kuddformad, 8-25 cm bred',
    habitat: 'Växer i barr- och lövskog, ofta under gran, tall och björk. Vanligast från augusti till oktober.',
  },
  {
    id: 'trattkantarell',
    name: 'Trattkantarell',
    latinName: 'Craterellus tubaeformis',
    image: trattkantarellImg,
    edible: true,
    description: 'En utmärkt matsvamp som ofta växer i stora mängder. Har en mild, något kryddig smak.',
    color: 'Brungrå till gråbrun hatt, gul till orange fot',
    capShape: 'Trattformad med tunt kött och vågiga kanter, 2-6 cm bred',
    habitat: 'Växer i mossiga barrskogar, ofta bland blåbärsris. Förekommer från september till november.',
  },
  {
    id: 'flugsvamp',
    name: 'Röd flugsvamp',
    latinName: 'Amanita muscaria',
    image: flugsvampImg,
    edible: false,
    description: 'En ikonisk men giftig svamp. Den röda flugsvampen är lätt att känna igen men ska absolut inte ätas.',
    color: 'Röd hatt med vita prickar, vit fot med ring och volva',
    capShape: 'Halvklotformad till platt, 8-20 cm bred',
    habitat: 'Växer i barr- och lövskog, ofta under björk och gran. Vanlig från augusti till november.',
    warning: '⚠️ GIFTIG! Innehåller muskarinliknande ämnen och ibotensyra som kan orsaka förgiftning med hallucinationer, illamående och i allvarliga fall kramper. Sök alltid läkarvård vid misstänkt förtäring.',
  },
  {
    id: 'champinjon',
    name: 'Champinjon',
    latinName: 'Agaricus bisporus',
    image: champinjonImg,
    edible: true,
    description: 'Världens mest odlade svamp. Vilda champinjoner har en mer utpräglad smak än odlade varianter.',
    color: 'Vit till ljusbrun hatt, rosa till chokladbruna skivor',
    capShape: 'Halvklotformad, 4-10 cm bred',
    habitat: 'Växer på gräsmarker, betesmarker och i trädgårdar. Förekommer från juni till oktober.',
  },
];

export type ConfidenceLevel = 'Hög' | 'Medel' | 'Låg';

export interface AnalysisResult {
  mushroom: Mushroom;
  confidence: ConfidenceLevel;
}
