import { galleryEn } from "./en";
import type { MediaId } from "./media";
import { galleryPt } from "./pt";
import type { GalleryUi, Language, MediaText } from "./types";

const controls = ({
  gallery,
  pause,
  play,
  open,
  close,
  previous,
  next,
  video,
  position,
}: GalleryUi): GalleryUi => ({
  gallery,
  pause,
  play,
  open,
  close,
  previous,
  next,
  video,
  position,
});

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

const ar: Record<MediaId, MediaText> = {
  film: {
    overline: "الفيلم",
    headline: "المدينة هي المسرح",
    description: "عشر ثوانٍ، من أول ضوء إلى آخر منعطف.",
    alt: "فيلم لسيارة كوبيه رمادية: المصباح الأمامي والعجلة والمقصورة والمؤخرة، ثم السيارة وهي تسير في المدينة ليلًا.",
  },
  filmTall: {
    overline: "أثناء الحركة",
    headline: "بعد الغروب",
    description: "حين تهدأ المدينة، يبدأ الطريق.",
    alt: "فيلم عمودي لسيارة كوبيه رمادية: المصباح الأمامي والعجلة والمقصورة والمؤخرة، ثم السيارة في شارع مبلل ليلًا.",
  },
  front: {
    overline: "التصميم الخارجي",
    headline: "حضور من النظرة الأولى",
    description: "خطوط مشدودة وأسطح نقية. تعرفها قبل أن تصل.",
    alt: "مقدمة سيارة رمادية داكنة داخل استوديو ومصباحها الأمامي مضاء.",
  },
  headlight: {
    overline: "الإضاءة",
    headline: "الليل يفسح الطريق",
    description: "خط واحد من الضوء يرسم النظرة وينير الطريق.",
    alt: "لقطة قريبة لمصباح أمامي بخط ضوئي مائل.",
  },
  wheel: {
    overline: "العجلات",
    headline: "قوة تراها العين",
    description: "أذرع نحيفة ومكابح ظاهرة. القوة تُقاس أيضًا عند التوقف.",
    alt: "عجلة بأذرع نحيفة وملقط مكابح أحمر على سيارة فضية.",
  },
  mirror: {
    overline: "الأسطح",
    headline: "السماء تليق بها",
    description: "كل انحناءة رُسمت لتلتقط آخر ضوء في النهار.",
    alt: "مرآة جانبية رمادية ينعكس عليها غروب الشمس.",
  },
  spoiler: {
    overline: "الديناميكا الهوائية",
    headline: "الريح إلى جانبك",
    description: "يرتفع الجناح فيطيعه الهواء. هكذا يتخذ الثبات شكلًا.",
    alt: "جناح خلفي مرفوع ومصباح خلفي مضاء لسيارة رمادية.",
  },
  rear: {
    overline: "التوقيع الخلفي",
    headline: "الكلمة الأخيرة",
    description: "خط ضوء واحد من جانب إلى آخر. هكذا يكون الخروج من المشهد.",
    alt: "مؤخرة سيارة رمادية داكنة يعبرها شريط من الضوء الأحمر.",
  },
  dashboard: {
    overline: "مقصورة القيادة",
    headline: "كل شيء يبدأ من هنا",
    description: "العدادات والشاشة وأدوات التحكم، كلها موجّهة نحو السائق.",
    alt: "مقصورة سيارة داكنة فيها عجلة قيادة وشاشات وإضاءة محيطية حمراء.",
  },
  steeringWheel: {
    overline: "عجلة القيادة",
    headline: "الطريق بين يديك",
    description: "قبضة ثابتة واستجابة مباشرة. كل أمر في متناول الإبهام.",
    alt: "عجلة قيادة رياضية بعلامة حمراء في أعلاها.",
  },
  display: {
    overline: "أوضاع القيادة",
    headline: "لمسة واحدة، وطابع آخر",
    description: "من الراحة إلى الرياضة، تتبع السيارة مزاج اللحظة.",
    alt: "شاشة وسطية تعرض أوضاع القيادة، ووضع Sport هو المختار.",
  },
  cabin: {
    overline: "المقصورة",
    headline: "للهدوء مكانه هنا",
    description: "أغلق الباب، ويبقى العالم في الخارج.",
    alt: "مقاعد أمامية داكنة بخياطة حمراء في ضوء آخر النهار.",
  },
  seat: {
    overline: "المواد",
    headline: "صُنع ليُلمس",
    description: "جلد مثقّب وخياطة ظاهرة. تفاصيل تشعر بها قبل أن تراها.",
    alt: "مقعد من الجلد المثقّب بخياطة ظاهرة في ضوء دافئ.",
  },
};

const ja: Record<MediaId, MediaText> = {
  film: {
    overline: "ザ・フィルム",
    headline: "この街が、舞台になる",
    description: "最初の光から最後のコーナーまで、10秒。",
    alt: "グレーのクーペの映像。ヘッドライト、ホイール、室内、リア、そして夜の街を走る姿。",
  },
  filmTall: {
    overline: "走りの中で",
    headline: "日が沈んだあとに",
    description: "街が静まるころ、道が始まる。",
    alt: "グレーのクーペの縦長の映像。ヘッドライト、ホイール、室内、リア、そして濡れた夜の道を走る姿。",
  },
  front: {
    overline: "エクステリアデザイン",
    headline: "ひと目でわかる存在感",
    description: "張りのあるライン、澄んだ面。現れる前から、それとわかる。",
    alt: "スタジオに置かれたダークグレーの車のフロント。ヘッドライトが点灯している。",
  },
  headlight: {
    overline: "ライト",
    headline: "夜が、道をあける",
    description: "一本の光が表情をつくり、行く道を照らす。",
    alt: "角度のついた光のラインを持つヘッドライトのクローズアップ。",
  },
  wheel: {
    overline: "ホイール",
    headline: "目に見える力強さ",
    description: "細いスポーク、のぞくブレーキ。力は、止まるときにも表れる。",
    alt: "細いスポークのホイールと赤いブレーキキャリパー。車体はシルバー。",
  },
  mirror: {
    overline: "サーフェス",
    headline: "空がよく似合う",
    description: "すべての曲面は、一日の最後の光をとらえるために描かれた。",
    alt: "夕焼けが映り込むグレーのドアミラー。",
  },
  spoiler: {
    overline: "エアロダイナミクス",
    headline: "風を味方に",
    description: "ウイングが上がり、空気が従う。安定感が形になる。",
    alt: "グレーの車の、せり上がったリアウイングと点灯したテールランプ。",
  },
  rear: {
    overline: "リアデザイン",
    headline: "最後のひとこと",
    description: "端から端まで、ひと筋の光。こうして舞台を去る。",
    alt: "赤い光の帯が走るダークグレーの車のリア。",
  },
  dashboard: {
    overline: "コックピット",
    headline: "すべてはここから",
    description: "メーター、スクリーン、操作系。すべてがドライバーを向いている。",
    alt: "ステアリング、スクリーン、赤いアンビエントライトのある暗い車内。",
  },
  steeringWheel: {
    overline: "ステアリング",
    headline: "道を、その手に",
    description: "確かな握り、素直な反応。すべての操作が親指の届くところに。",
    alt: "上部に赤いマークが入ったスポーツステアリング。",
  },
  display: {
    overline: "ドライブモード",
    headline: "ひと触れで、別の表情",
    description: "コンフォートからスポーツまで、クルマがその時の気分に応える。",
    alt: "ドライブモードを表示し、Sportが選ばれているセンタースクリーン。",
  },
  cabin: {
    overline: "キャビン",
    headline: "静けさの居場所",
    description: "ドアを閉めれば、世界は外に残る。",
    alt: "夕方の光に照らされた、赤いステッチのダークカラーのフロントシート。",
  },
  seat: {
    overline: "マテリアル",
    headline: "触れるためにつくられた",
    description: "パーフォレーテッドレザーと見せるステッチ。見る前に感じるディテール。",
    alt: "暖かい光の中の、ステッチを見せたパーフォレーテッドレザーのシート。",
  },
};

const zh: Record<MediaId, MediaText> = {
  film: {
    overline: "影片",
    headline: "城市就是舞台",
    description: "十秒，从第一束光到最后一个弯道。",
    alt: "一辆灰色双门轿跑的影片：大灯、轮毂、内饰、车尾，以及夜间驶过城市的画面。",
  },
  filmTall: {
    overline: "行进之中",
    headline: "日落之后",
    description: "当城市慢下来，路才刚刚开始。",
    alt: "一辆灰色双门轿跑的竖版影片：大灯、轮毂、内饰、车尾，以及夜间驶过湿润街道的画面。",
  },
  front: {
    overline: "外观设计",
    headline: "一眼即知的气场",
    description: "线条紧致，表面纯净。未到眼前，已能认出。",
    alt: "摄影棚内一辆深灰色汽车的车头，大灯亮起。",
  },
  headlight: {
    overline: "灯光",
    headline: "夜色为它让路",
    description: "一道光线勾勒眼神，也照亮前路。",
    alt: "大灯特写，带有折角的光线。",
  },
  wheel: {
    overline: "轮毂",
    headline: "看得见的力量",
    description: "纤细轮辐，制动外露。动力，也体现在停下的那一刻。",
    alt: "银色汽车上的细辐轮毂与红色制动卡钳。",
  },
  mirror: {
    overline: "车身曲面",
    headline: "天空与它相衬",
    description: "每一道曲线，都为捕捉一天中最后的光。",
    alt: "映着落日的灰色外后视镜。",
  },
  spoiler: {
    overline: "空气动力学",
    headline: "让风站在你这边",
    description: "尾翼升起，气流随之而动。稳定有了形状。",
    alt: "灰色汽车升起的尾翼与点亮的尾灯。",
  },
  rear: {
    overline: "车尾设计",
    headline: "最后一笔",
    description: "一道光，从一侧到另一侧。这就是离场的方式。",
    alt: "深灰色汽车的车尾，带有一道红色光带。",
  },
  dashboard: {
    overline: "驾驶舱",
    headline: "一切从这里开始",
    description: "仪表、屏幕与操控，全都朝向驾驶者。",
    alt: "昏暗的车内，有方向盘、屏幕和红色氛围灯。",
  },
  steeringWheel: {
    overline: "方向盘",
    headline: "路，在你手中",
    description: "握感扎实，响应直接。所有操控都在拇指可及之处。",
    alt: "顶部带红色标记的运动型方向盘。",
  },
  display: {
    overline: "驾驶模式",
    headline: "轻触之间，换种性格",
    description: "从舒适到运动，汽车随你此刻的心情而变。",
    alt: "中控屏显示驾驶模式，已选中 Sport。",
  },
  cabin: {
    overline: "座舱",
    headline: "安静有了位置",
    description: "关上车门，世界留在外面。",
    alt: "傍晚光线下带红色缝线的深色前排座椅。",
  },
  seat: {
    overline: "材质",
    headline: "为触摸而生",
    description: "打孔皮革，外露缝线。未曾看见，先已感受。",
    alt: "暖光下带外露缝线的打孔皮革座椅。",
  },
};

/** The component in each market: the words of its own controls, then the content. */
export const TRANSLATIONS: Record<
  Language,
  { ui: GalleryUi; library: Record<MediaId, MediaText> }
> = {
  pt: { ui: controls(galleryPt.ui), library: galleryPt.ui.library },
  en: { ui: controls(galleryEn.ui), library: galleryEn.ui.library },
  de: {
    ui: {
      gallery: "Galerie",
      pause: "Videos anhalten",
      play: "Videos abspielen",
      open: "Groß anzeigen",
      close: "Schließen",
      previous: "Zurück",
      next: "Weiter",
      video: "Video",
      position: "{n} von {total}",
    },
    library: de,
  },
  fi: {
    ui: {
      gallery: "Galleria",
      pause: "Pysäytä videot",
      play: "Toista videot",
      open: "Avaa suurena",
      close: "Sulje",
      previous: "Edellinen",
      next: "Seuraava",
      video: "Video",
      position: "{n} / {total}",
    },
    library: fi,
  },
  ar: {
    ui: {
      gallery: "المعرض",
      pause: "إيقاف الفيديو",
      play: "تشغيل الفيديو",
      open: "عرض بالحجم الكامل",
      close: "إغلاق",
      previous: "السابق",
      next: "التالي",
      video: "فيديو",
      position: "{n} من {total}",
    },
    library: ar,
  },
  ja: {
    ui: {
      gallery: "ギャラリー",
      pause: "動画を停止",
      play: "動画を再生",
      open: "拡大して見る",
      close: "閉じる",
      previous: "前へ",
      next: "次へ",
      video: "動画",
      position: "{n} / {total}",
    },
    library: ja,
  },
  zh: {
    ui: {
      gallery: "图库",
      pause: "暂停视频",
      play: "播放视频",
      open: "放大查看",
      close: "关闭",
      previous: "上一张",
      next: "下一张",
      video: "视频",
      position: "{n} / {total}",
    },
    library: zh,
  },
};
