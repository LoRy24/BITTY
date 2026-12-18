import {
  BookOpen,
  Divide,
  Landmark,
  Globe,
  Microscope,
  Languages,
  Palette,
  Music,
  Monitor,
  Volleyball,
  Camera,
  Download,
  Clock,
} from "lucide-react";

export const classes = [
  {
    number: 1,
    color: "#F8DDE5",
    theme: "pink",
    intro: "Le prime grandi scoperte",
  },
  {
    number: 2,
    color: "#DCE9FA",
    theme: "blue",
    intro: "Nuove idee prendono forma",
  },
  {
    number: 3,
    color: "#DDF0E4",
    theme: "mint",
    intro: "Conoscenze in movimento",
  },
  {
    number: 4,
    color: "#F8E8CF",
    theme: "gold",
    intro: "La curiosità diventa progetto",
  },
  {
    number: 5,
    color: "#E9E0FA",
    theme: "lilac",
    intro: "Pronti per nuove avventure",
  },
];

export const subjects = [
  { slug: "italiano", name: "Italiano", color: "#F8DDE5", icon: BookOpen },
  { slug: "matematica", name: "Matematica", color: "#DCE9FA", icon: Divide },
  { slug: "storia", name: "Storia", color: "#F8E8CF", icon: Landmark },
  { slug: "geografia", name: "Geografia", color: "#DDF0E4", icon: Globe },
  { slug: "scienze", name: "Scienze", color: "#E9E0FA", icon: Microscope },
  { slug: "inglese", name: "Inglese", color: "#DDF1F2", icon: Languages },
  { slug: "arte", name: "Arte e immagine", color: "#F8DDF0", icon: Palette },
  { slug: "musica", name: "Musica", color: "#FFF0C9", icon: Music },
  { slug: "tecnologia", name: "Tecnologia", color: "#DFE9F3", icon: Monitor },
  {
    slug: "motoria",
    name: "Educazione motoria",
    color: "#E3F0D8",
    icon: Volleyball,
  },
];

export const getSubject = (slug: string) =>
  subjects.find((subject) => subject.slug === slug);
export const getClass = (value: string) =>
  classes.find((item) => String(item.number) === value);

export const sections = [
  {
    id: "galleria",
    icon: Camera,
    label: "Galleria",
    color: "#F8DDE5",
    bar: "#66508F",
    heading: "Galleria fotografica",
    title: "Le fotografie delle nostre attività",
    text: "Qui saranno raccolte le immagini, gli album e i ricordi dei progetti svolti in classe.",
    action: "Apri la galleria fotografica",
  },
  {
    id: "download",
    icon: Download,
    label: "Download",
    color: "#DCE9FA",
    bar: "#456C9B",
    heading: "Materiali da scaricare",
    title: "Archivio dei materiali didattici",
    text: "Qui saranno elencati PDF, schede, presentazioni e documenti condivisi.",
    action: "Apri i materiali da scaricare",
  },
  {
    id: "recenti",
    icon: Clock,
    label: "Recenti",
    color: "#DDF0E4",
    bar: "#36866F",
    heading: "Caricamenti recenti",
    title: "Le ultime novità di questa materia",
    text: "I nuovi contenuti appariranno qui, ordinati dal più recente.",
    action: "Visualizza tutti i caricamenti recenti",
  },
];
export const kinds = new Map([
  ["download", "Documenti e download"],
  ["galleria", "Galleria fotografica"],
  ["altro", "Altro"],
]);
