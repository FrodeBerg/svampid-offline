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
    "id": "kantarell",
    "name": "Kantarell",
    "latinName": "Cantharellus cibarius",
    "image": kantarellImg,
    "edible": true,
    "description": "En av Sveriges mest populära matsvampar. Mild, fruktig smak med arom som påminner om aprikos.",
    "color": "Gul till orange",
    "capShape": "Trattformad med vågiga kanter, 3–10 cm",
    "habitat": "Barr- och lövskog, ofta nära björk, gran och tall. Juli–oktober.",
    "embedding": embeddings.chanterelle
  },
  {
    "id": "trattkantarell",
    "name": "Trattkantarell",
    "latinName": "Craterellus tubaeformis",
    "image": trattkantarellImg,
    "edible": true,
    "description": "Mycket omtyckt matsvamp med mild smak. Vanlig sen på hösten.",
    "color": "Brungul hatt, gul fot",
    "capShape": "Trattformad, tunn hatt",
    "habitat": "Fuktig barrskog, ofta i stora mängder. September–november.",
    "embedding": embeddings.winter_chanterelle
  },
  {
    "id": "karljohan",
    "name": "Karljohan (Stensopp)",
    "latinName": "Boletus edulis",
    "image": karljohanImg,
    "edible": true,
    "description": "Exklusiv matsvamp med nötaktig smak. Mycket eftertraktad.",
    "color": "Brun hatt, vit till ljusbrun fot",
    "capShape": "Kraftig, välvd hatt",
    "habitat": "Barr- och lövskog. Sommar till höst.",
    "embedding": embeddings.penny_bun
  },
  {
    "id": "brunsopp",
    "name": "Brunsopp",
    "latinName": "Imleria badia",
    "image": brunsoppImg,
    "edible": true,
    "description": "God matsvamp som ofta används torkad.",
    "color": "Mörkbrun hatt",
    "capShape": "Välvd till platt",
    "habitat": "Barrskog, ofta vid gran. Juli–oktober.",
    "embedding": embeddings.bay_bolete
  },
  {
    "id": "ostronmussling",
    "name": "Ostronmussling",
    "latinName": "Pleurotus ostreatus",
    "image": ostronmusslingImg,
    "edible": true,
    "description": "Odlad och vild matsvamp med mild smak och fast konsistens.",
    "color": "Grå till blågrå",
    "capShape": "Musselliknande, sidoställd fot",
    "habitat": "Växer på döda lövträd, främst höst och vinter.",
    "embedding": embeddings.oyster_mushroom
  },
  {
    "id": "vit_flugsvamp",
    "name": "Vit flugsvamp",
    "latinName": "Amanita virosa",
    "image": vitFlugsvampImg,
    "edible": false,
    "description": "Extremt giftig. Innehåller amatoxiner som kan orsaka död.",
    "color": "Helt vit",
    "capShape": "Klockformad till utbredd",
    "habitat": "Barr- och lövskog. Sommar–höst.",
    "embedding": embeddings.destroying_angel
  },
  {
    "id": "rod_flugsvamp",
    "name": "Röd flugsvamp",
    "latinName": "Amanita muscaria",
    "image": rodFlugsvampImg,
    "edible": false,
    "description": "Klassisk röd svamp med vita prickar. Giftig.",
    "color": "Röd med vita vårtor",
    "capShape": "Halvklotformad till platt",
    "habitat": "Barr- och björkskog. Sensommar–höst.",
    "embedding": embeddings.fly_agaric

  },
  {
    "id": "brun_flugsvamp",
    "name": "Brun flugsvamp",
    "latinName": "Amanita pantherina",
    "image": brunFlugsvampImg,
    "edible": false,
    "description": "Mycket giftig, kan förväxlas med ätliga arter.",
    "color": "Brun med vita prickar",
    "capShape": "Välvd till platt",
    "habitat": "Löv- och barrskog. Sommar–höst.",
    "embedding": embeddings.panthercap
  },
  {
    "id": "stenmurkla",
    "name": "Stenmurkla",
    "latinName": "Gyromitra esculenta",
    "image": stenmurklaImg,
    "edible": false,
    "description": "Mycket giftig. Farlig även efter tillagning.",
    "color": "Mörkbrun, hjärnlik",
    "capShape": "Oregelbunden, veckad",
    "habitat": "Sandig barrskog på våren.",
    "embedding": embeddings.false_morel
  },
  {
    "id": "giftkremla",
    "name": "Giftkremla",
    "latinName": "Russula emetica",
    "image": giftkremlaImg,
    "edible": false,
    "description": "Orsakar kraftiga magbesvär.",
    "color": "Röd hatt, vit fot",
    "capShape": "Platt till svagt välvd",
    "habitat": "Fuktig barrskog. Sommar–höst.",
    "embedding": embeddings.the_sickener
  }
];
