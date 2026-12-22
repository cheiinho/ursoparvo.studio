import { galleryEn } from "./en";
import type { MediaId } from "./media";
import { galleryPt } from "./pt";
import type { Language, MediaText } from "./types";

/** Written for the prototype, to try the tiles with longer words. */
const de: Record<MediaId, MediaText> = {
  film: {
    overline: "Der Film",
    headline: "Die Stadt ist die Bühne",
    description: "Zehn Sekunden, vom ersten Licht bis zur letzten Kurve.",
    alt: "Film eines grauen Coupés: Scheinwerfer, Felge, Innenraum, Heck und das Auto auf nächtlicher Fahrt durch eine Stadt.",
  },
  filmTall: {
    overline: "In Bewegung",
    headline: "Nach Sonnenuntergang",
    description: "Wenn die Stadt zur Ruhe kommt, beginnt die Straße.",
    alt: "Hochformatiger Film eines grauen Coupés: Scheinwerfer, Felge, Innenraum, Heck und das Auto auf einer nassen Straße bei Nacht.",
  },
  front: {
    overline: "Exterieurdesign",
    headline: "Präsenz auf den ersten Blick",
    description: "Straffe Linien, klare Flächen. Man erkennt ihn, bevor er ankommt.",
    alt: "Front eines dunkelgrauen Autos mit eingeschaltetem Scheinwerfer in einem Studio.",
  },
  headlight: {
    overline: "Licht",
    headline: "Die Nacht macht Platz",
    description: "Eine einzige Lichtlinie prägt den Blick und zeigt die Straße.",
    alt: "Nahaufnahme eines Scheinwerfers mit einer abgewinkelten Lichtlinie.",
  },
  wheel: {
    overline: "Felgen",
    headline: "Kraft, die man sieht",
    description: "Schlanke Speichen, sichtbare Bremsen. Leistung zeigt sich auch beim Anhalten.",
    alt: "Felge mit schlanken Speichen und rotem Bremssattel an einem silbernen Auto.",
  },
  mirror: {
    overline: "Oberflächen",
    headline: "Der Himmel steht ihm gut",
    description: "Jede Wölbung ist so gezeichnet, dass sie das letzte Licht des Tages einfängt.",
    alt: "Grauer Außenspiegel, in dem sich der Sonnenuntergang spiegelt.",
  },
  spoiler: {
    overline: "Aerodynamik",
    headline: "Der Wind auf Ihrer Seite",
    description: "Der Heckflügel fährt aus, die Luft gehorcht. Stabilität nimmt Gestalt an.",
    alt: "Ausgefahrener Heckflügel und leuchtende Rückleuchte eines grauen Autos.",
  },
  rear: {
    overline: "Hecksignatur",
    headline: "Das letzte Wort",
    description: "Ein Lichtstrich von Seite zu Seite. So verlässt man die Bühne.",
    alt: "Heck eines dunkelgrauen Autos mit einem roten Lichtband.",
  },
  dashboard: {
    overline: "Cockpit",
    headline: "Hier beginnt alles",
    description: "Instrumente, Bildschirm und Bedienelemente, alles dem Fahrer zugewandt.",
    alt: "Dunkler Innenraum eines Autos mit Lenkrad, Bildschirmen und rotem Ambientelicht.",
  },
  steeringWheel: {
    overline: "Lenkrad",
    headline: "Die Straße in Ihren Händen",
    description: "Fester Griff, direkte Reaktion. Jede Funktion in Reichweite des Daumens.",
    alt: "Sportlenkrad mit einer roten Markierung oben.",
  },
  display: {
    overline: "Fahrmodusauswahl",
    headline: "Eine Berührung, ein anderer Charakter",
    description: "Von Komfort bis Sport folgt das Fahrzeug der Stimmung des Augenblicks.",
    alt: "Zentraler Bildschirm mit den Fahrmodi, ausgewählt ist Sport.",
  },
  cabin: {
    overline: "Innenraum",
    headline: "Stille hat hier ihren Platz",
    description: "Tür zu, und der Rest der Welt bleibt draußen.",
    alt: "Dunkle Vordersitze mit roten Nähten im Licht des späten Nachmittags.",
  },
  seat: {
    overline: "Materialien",
    headline: "Gemacht, um berührt zu werden",
    description:
      "Perforiertes Leder, sichtbare Nähte. Details, die man spürt, bevor man sie sieht.",
    alt: "Sitz aus perforiertem Leder mit sichtbaren Nähten in warmem Licht.",
  },
};

const fi: Record<MediaId, MediaText> = {
  film: {
    overline: "Elokuva",
    headline: "Kaupunki on näyttämö",
    description: "Kymmenen sekuntia ensimmäisestä valosta viimeiseen mutkaan.",
    alt: "Elokuva harmaasta coupésta: ajovalo, vanne, sisätilat, takaosa ja auto ajamassa kaupungissa yöllä.",
  },
  filmTall: {
    overline: "Liikkeessä",
    headline: "Auringonlaskun jälkeen",
    description: "Kun kaupunki hiljenee, tie alkaa.",
    alt: "Pystysuuntainen elokuva harmaasta coupésta: ajovalo, vanne, sisätilat, takaosa ja auto märällä kadulla yöllä.",
  },
  front: {
    overline: "Ulkomuotoilu",
    headline: "Läsnäolo, jonka huomaa heti",
    description: "Jännitteiset linjat, puhtaat pinnat. Sen tunnistaa jo ennen kuin se saapuu.",
    alt: "Tummanharmaan auton keula studiossa, ajovalo päällä.",
  },
  headlight: {
    overline: "Valo",
    headline: "Yö antaa tietä",
    description: "Yksi ainoa valoviiva muotoilee katseen ja näyttää tien.",
    alt: "Lähikuva ajovalosta, jossa on kulmikas valoviiva.",
  },
  wheel: {
    overline: "Vanteet",
    headline: "Näkyvää voimaa",
    description: "Ohuet puolat, jarrut esillä. Teho mitataan myös pysähtyessä.",
    alt: "Ohutpuolainen vanne ja punainen jarrusatula hopeanvärisessä autossa.",
  },
  mirror: {
    overline: "Pinnat",
    headline: "Taivas pukee sitä",
    description: "Jokainen kaari on piirretty vangitsemaan päivän viimeinen valo.",
    alt: "Harmaa sivupeili, josta heijastuu auringonlasku.",
  },
  spoiler: {
    overline: "Aerodynamiikka",
    headline: "Tuuli puolellasi",
    description: "Siipi nousee ja ilma tottelee. Vakaus saa muodon.",
    alt: "Harmaan auton ylös noussut takasiipi ja palava takavalo.",
  },
  rear: {
    overline: "Takavalot",
    headline: "Viimeinen sana",
    description: "Yksi valoviiva laidasta laitaan. Näin poistutaan näyttämöltä.",
    alt: "Tummanharmaan auton takaosa, jossa on punainen valonauha.",
  },
  dashboard: {
    overline: "Kuljettajan paikka",
    headline: "Kaikki alkaa tästä",
    description: "Mittarit, näyttö ja hallintalaitteet, kaikki kuljettajaan päin käännettyinä.",
    alt: "Auton tumma sisätila, jossa on ohjauspyörä, näyttöjä ja punainen tunnelmavalo.",
  },
  steeringWheel: {
    overline: "Ohjauspyörä",
    headline: "Tie käsissäsi",
    description: "Napakka ote, välitön vaste. Kaikki toiminnot peukalon ulottuvilla.",
    alt: "Urheiluohjauspyörä, jonka yläosassa on punainen merkki.",
  },
  display: {
    overline: "Ajotilan valinta",
    headline: "Yksi kosketus, toinen luonne",
    description: "Mukavuudesta urheilullisuuteen: auto seuraa hetken tunnelmaa.",
    alt: "Keskinäyttö, jossa näkyvät ajotilat ja valittuna on Sport.",
  },
  cabin: {
    overline: "Matkustamo",
    headline: "Hiljaisuudella on paikkansa",
    description: "Sulje ovi, ja muu maailma jää ulkopuolelle.",
    alt: "Tummat etuistuimet punaisin tikkauksin iltapäivän valossa.",
  },
  seat: {
    overline: "Materiaalit",
    headline: "Tehty kosketettavaksi",
    description:
      "Rei’itetty nahka, näkyvät tikkaukset. Yksityiskohta, jonka tuntee ennen kuin näkee.",
    alt: "Rei’itetystä nahasta tehty istuin, jossa on näkyvät tikkaukset, lämpimässä valossa.",
  },
};

/** The demo library's texts, in every language the prototype offers. */
export const TILE_TEXTS: Record<Language, Record<MediaId, MediaText>> = {
  pt: galleryPt.ui.library,
  en: galleryEn.ui.library,
  de,
  fi,
};
