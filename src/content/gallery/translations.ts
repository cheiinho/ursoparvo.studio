import { galleryEn } from "./en";
import type { MediaId } from "./media";
import { galleryPt } from "./pt";
import type { Language, TileText } from "./types";

/** Written for the prototype, to try the tiles with longer words. */
const de: Record<MediaId, TileText> = {
  film: {
    overline: "Der Film",
    headline: "Die Stadt ist die Bühne",
    description: "Zehn Sekunden, vom ersten Licht bis zur letzten Kurve.",
  },
  filmTall: {
    overline: "In Bewegung",
    headline: "Nach Sonnenuntergang",
    description: "Wenn die Stadt zur Ruhe kommt, beginnt die Straße.",
  },
  front: {
    overline: "Exterieurdesign",
    headline: "Präsenz auf den ersten Blick",
    description: "Straffe Linien, klare Flächen. Man erkennt ihn, bevor er ankommt.",
  },
  headlight: {
    overline: "Licht",
    headline: "Die Nacht macht Platz",
    description: "Eine einzige Lichtlinie prägt den Blick und zeigt die Straße.",
  },
  wheel: {
    overline: "Felgen",
    headline: "Kraft, die man sieht",
    description: "Schlanke Speichen, sichtbare Bremsen. Leistung zeigt sich auch beim Anhalten.",
  },
  mirror: {
    overline: "Oberflächen",
    headline: "Der Himmel steht ihm gut",
    description: "Jede Wölbung ist so gezeichnet, dass sie das letzte Licht des Tages einfängt.",
  },
  spoiler: {
    overline: "Aerodynamik",
    headline: "Der Wind auf Ihrer Seite",
    description: "Der Heckflügel fährt aus, die Luft gehorcht. Stabilität nimmt Gestalt an.",
  },
  rear: {
    overline: "Hecksignatur",
    headline: "Das letzte Wort",
    description: "Ein Lichtstrich von Seite zu Seite. So verlässt man die Bühne.",
  },
  dashboard: {
    overline: "Cockpit",
    headline: "Hier beginnt alles",
    description: "Instrumente, Bildschirm und Bedienelemente, alles dem Fahrer zugewandt.",
  },
  steeringWheel: {
    overline: "Lenkrad",
    headline: "Die Straße in Ihren Händen",
    description: "Fester Griff, direkte Reaktion. Jede Funktion in Reichweite des Daumens.",
  },
  display: {
    overline: "Fahrmodusauswahl",
    headline: "Eine Berührung, ein anderer Charakter",
    description: "Von Komfort bis Sport folgt das Fahrzeug der Stimmung des Augenblicks.",
  },
  cabin: {
    overline: "Innenraum",
    headline: "Stille hat hier ihren Platz",
    description: "Tür zu, und der Rest der Welt bleibt draußen.",
  },
  seat: {
    overline: "Materialien",
    headline: "Gemacht, um berührt zu werden",
    description:
      "Perforiertes Leder, sichtbare Nähte. Details, die man spürt, bevor man sie sieht.",
  },
};

const fi: Record<MediaId, TileText> = {
  film: {
    overline: "Elokuva",
    headline: "Kaupunki on näyttämö",
    description: "Kymmenen sekuntia ensimmäisestä valosta viimeiseen mutkaan.",
  },
  filmTall: {
    overline: "Liikkeessä",
    headline: "Auringonlaskun jälkeen",
    description: "Kun kaupunki hiljenee, tie alkaa.",
  },
  front: {
    overline: "Ulkomuotoilu",
    headline: "Läsnäolo, jonka huomaa heti",
    description: "Jännitteiset linjat, puhtaat pinnat. Sen tunnistaa jo ennen kuin se saapuu.",
  },
  headlight: {
    overline: "Valo",
    headline: "Yö antaa tietä",
    description: "Yksi ainoa valoviiva muotoilee katseen ja näyttää tien.",
  },
  wheel: {
    overline: "Vanteet",
    headline: "Näkyvää voimaa",
    description: "Ohuet puolat, jarrut esillä. Teho mitataan myös pysähtyessä.",
  },
  mirror: {
    overline: "Pinnat",
    headline: "Taivas pukee sitä",
    description: "Jokainen kaari on piirretty vangitsemaan päivän viimeinen valo.",
  },
  spoiler: {
    overline: "Aerodynamiikka",
    headline: "Tuuli puolellasi",
    description: "Siipi nousee ja ilma tottelee. Vakaus saa muodon.",
  },
  rear: {
    overline: "Takavalot",
    headline: "Viimeinen sana",
    description: "Yksi valoviiva laidasta laitaan. Näin poistutaan näyttämöltä.",
  },
  dashboard: {
    overline: "Kuljettajan paikka",
    headline: "Kaikki alkaa tästä",
    description: "Mittarit, näyttö ja hallintalaitteet, kaikki kuljettajaan päin käännettyinä.",
  },
  steeringWheel: {
    overline: "Ohjauspyörä",
    headline: "Tie käsissäsi",
    description: "Napakka ote, välitön vaste. Kaikki toiminnot peukalon ulottuvilla.",
  },
  display: {
    overline: "Ajotilan valinta",
    headline: "Yksi kosketus, toinen luonne",
    description: "Mukavuudesta urheilullisuuteen: auto seuraa hetken tunnelmaa.",
  },
  cabin: {
    overline: "Matkustamo",
    headline: "Hiljaisuudella on paikkansa",
    description: "Sulje ovi, ja muu maailma jää ulkopuolelle.",
  },
  seat: {
    overline: "Materiaalit",
    headline: "Tehty kosketettavaksi",
    description:
      "Rei’itetty nahka, näkyvät tikkaukset. Yksityiskohta, jonka tuntee ennen kuin näkee.",
  },
};

/** The demo library's tile texts, in every language the prototype offers. */
export const TILE_TEXTS: Record<Language, Record<MediaId, TileText>> = {
  pt: galleryPt.ui.library,
  en: galleryEn.ui.library,
  de,
  fi,
};
