import type { Wert } from "@/types/werte-finder"

function toId(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

const werteTexte = [
  "gut für meine Familie sorgen",
  "den Familienzusammenhalt stärken",
  "für ein gemütliches und schönes Zuhause sorgen",
  "in der Familie einen vertrauten Umgang pflegen",
  "dazu beitragen, dass es in meiner Ehe/Beziehung uns beiden gut geht",
  "Zärtlichkeit, Erotik, Sexualität erleben",
  "eine liebevolle Beziehung zu meinem (Ehe-)Partner pflegen",
  "meinen Kindern ermöglichen, ihre Persönlichkeit zu entfalten",
  "meinen Kindern ein Vorbild sein",
  "für meine Kinder da sein, wenn sie mich brauchen",
  "meine Kinder auf ihrem Weg ins Leben zu unterstützen",
  "in freundschaftlichen Beziehungen zuverlässig sein",
  "ein offenes Ohr für andere haben",
  "andere teilhaben lassen an dem, was in mir vorgeht",
  "anderen helfen",
  "auf andere Menschen zugehen",
  "den Ausgleich suchen zwischen den Interessen der anderen und meinen eigenen",
  "kompetent sein",
  "Erfolg haben",
  "mit Kollegen, Vorgesetzten und Mitarbeitern gut auskommen",
  "meinen Horizont erweitern",
  "das Leben verstehen",
  "neue Kenntnisse und Fähigkeiten erwerben",
  "die Welt kennenlernen",
  "kreativ sein",
  "meine Interessensgebiete pflegen",
  "unterhaltsamen Aktivitäten nachgehen",
  "in Einklang mit meinem Glauben leben",
  "meine Spiritualität entfalten",
  "mich als Mensch weiterentwickeln",
  "mich in einer Glaubensgemeinschaft einbringen",
  "in Einklang mit der Natur leben",
  "mich für Schwächere einsetzen",
  "mich für gesellschaftliche Belange einsetzen",
  "gut informiert sein über das Weltgeschehen",
  "für meine körperliche Fitness sorgen",
  "mich gut ernähren",
  "erholsame und entspannende Dinge tun",
]

export const WERTE: Wert[] = werteTexte.map((text) => ({
  id: toId(text),
  text,
  isCustom: false,
}))
