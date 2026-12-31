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

/** Written for the prototype, to try the tiles with longer words. Native speakers have yet to review them. */
const de: Record<MediaId, MediaText> = {
  film: {
    overline: "Video",
    headline: "Nächtliche Innenstadtfahrt",
    description: "Zehn Sekunden Nachtfahrt durch die Stadt.",
    alt: "Film eines grauen Coupés: Scheinwerfer, Felge, Innenraum, Heck und das Auto auf nächtlicher Fahrt durch eine Stadt.",
  },
  filmTall: {
    overline: "Hochformatvideo",
    headline: "Das Auto auf regennasser Fahrbahn",
    description: "Hochformatvideo einer Straße bei Nacht.",
    alt: "Hochformatiger Film eines grauen Coupés: Scheinwerfer, Felge, Innenraum, Heck und das Auto auf einer nassen Straße bei Nacht.",
  },
  front: {
    overline: "Exterieur",
    headline: "Fahrzeugvorderseite",
    description: "Eingeschalteter Scheinwerfer im Studio.",
    alt: "Front eines dunkelgrauen Autos mit eingeschaltetem Scheinwerfer in einem Studio.",
  },
  headlight: {
    overline: "Licht",
    headline: "Frontscheinwerfer",
    description: "Eine abgewinkelte Lichtlinie.",
    alt: "Nahaufnahme eines Scheinwerfers mit einer abgewinkelten Lichtlinie.",
  },
  wheel: {
    overline: "Felgen",
    headline: "Felge und Bremssattel",
    description: "Schlanke Speichen und ein roter Bremssattel.",
    alt: "Felge mit schlanken Speichen und rotem Bremssattel an einem silbernen Auto.",
  },
  mirror: {
    overline: "Exterieur",
    headline: "Außenrückspiegel",
    description: "Der Sonnenuntergang spiegelt sich im Außenspiegel.",
    alt: "Grauer Außenspiegel, in dem sich der Sonnenuntergang spiegelt.",
  },
  spoiler: {
    overline: "Aerodynamik",
    headline: "Heckflügel",
    description: "Ausgefahrener Heckflügel und eingeschaltete Rückleuchte.",
    alt: "Ausgefahrener Heckflügel und leuchtende Rückleuchte eines grauen Autos.",
  },
  rear: {
    overline: "Heck",
    headline: "Fahrzeugrückseite",
    description: "Ein rotes Leuchtenband über die gesamte Fahrzeugbreite.",
    alt: "Heck eines dunkelgrauen Autos mit einem roten Lichtband.",
  },
  dashboard: {
    overline: "Fahrerplatz",
    headline: "Armaturenbrett und Bedienelemente",
    description: "Lenkrad, Bildschirme und rote Ambientebeleuchtung.",
    alt: "Dunkler Innenraum eines Autos mit Lenkrad, Bildschirmen und rotem Ambientelicht.",
  },
  steeringWheel: {
    overline: "Innenraum",
    headline: "Sportlenkrad",
    description: "Mit einer roten Markierung am oberen Lenkradkranz.",
    alt: "Sportlenkrad mit einer roten Markierung oben.",
  },
  display: {
    overline: "Bildschirm",
    headline: "Fahrmodusauswahl",
    description: "Der Fahrmodus wird auf dem Zentralbildschirm ausgewählt.",
    alt: "Zentraler Bildschirm mit den Fahrmodi, ausgewählt ist Sport.",
  },
  cabin: {
    overline: "Innenraum",
    headline: "Vordersitze",
    description: "Dunkle Vordersitze mit roten Kontrastnähten.",
    alt: "Dunkle Vordersitze mit roten Nähten im Licht des späten Nachmittags.",
  },
  seat: {
    overline: "Materialien",
    headline: "Ledersitz",
    description: "Perforiertes Leder mit sichtbaren Ziernähten.",
    alt: "Sitz aus perforiertem Leder mit sichtbaren Nähten in warmem Licht.",
  },
};

const fi: Record<MediaId, MediaText> = {
  film: {
    overline: "Video",
    headline: "Yöllinen kaupunkiajo",
    description: "Kymmenen sekuntia yöajoa kaupungissa.",
    alt: "Elokuva harmaasta coupésta: ajovalo, vanne, sisätilat, takaosa ja auto ajamassa kaupungissa yöllä.",
  },
  filmTall: {
    overline: "Pystyvideo",
    headline: "Auto märällä kadulla",
    description: "Pystysuuntainen video yöllisestä kadusta.",
    alt: "Pystysuuntainen elokuva harmaasta coupésta: ajovalo, vanne, sisätilat, takaosa ja auto märällä kadulla yöllä.",
  },
  front: {
    overline: "Ulkopuoli",
    headline: "Auton etuosa",
    description: "Ajovalo päällä studiossa.",
    alt: "Tummanharmaan auton keula studiossa, ajovalo päällä.",
  },
  headlight: {
    overline: "Valo",
    headline: "Ajovaloumpio",
    description: "Kulmikas valoviiva.",
    alt: "Lähikuva ajovalosta, jossa on kulmikas valoviiva.",
  },
  wheel: {
    overline: "Vanteet",
    headline: "Vanne ja jarrusatula",
    description: "Ohuet puolat ja punainen jarrusatula.",
    alt: "Ohutpuolainen vanne ja punainen jarrusatula hopeanvärisessä autossa.",
  },
  mirror: {
    overline: "Ulkopuoli",
    headline: "Ulkotaustapeili",
    description: "Auringonlasku heijastuu peilistä.",
    alt: "Harmaa sivupeili, josta heijastuu auringonlasku.",
  },
  spoiler: {
    overline: "Aerodynamiikka",
    headline: "Takasiipi",
    description: "Siipi nostettuna ja takavalo päällä.",
    alt: "Harmaan auton ylös noussut takasiipi ja palava takavalo.",
  },
  rear: {
    overline: "Takaosa",
    headline: "Auton takaosa",
    description: "Punainen valonauha koko auton leveydeltä.",
    alt: "Tummanharmaan auton takaosa, jossa on punainen valonauha.",
  },
  dashboard: {
    overline: "Kuljettajan paikka",
    headline: "Kojelauta ja hallintalaitteet",
    description: "Ohjauspyörä, näytöt ja punainen tunnelmavalaistus.",
    alt: "Auton tumma sisätila, jossa on ohjauspyörä, näyttöjä ja punainen tunnelmavalo.",
  },
  steeringWheel: {
    overline: "Sisätilat",
    headline: "Urheiluohjauspyörä",
    description: "Punainen merkki yläreunassa.",
    alt: "Urheiluohjauspyörä, jonka yläosassa on punainen merkki.",
  },
  display: {
    overline: "Näyttö",
    headline: "Ajotilavaihtoehdot",
    description: "Ajotila valitaan keskinäytöltä.",
    alt: "Keskinäyttö, jossa näkyvät ajotilat ja valittuna on Sport.",
  },
  cabin: {
    overline: "Matkustamo",
    headline: "Etuistuimet",
    description: "Tummat istuimet ja punaiset tikkaukset.",
    alt: "Tummat etuistuimet punaisin tikkauksin iltapäivän valossa.",
  },
  seat: {
    overline: "Materiaalit",
    headline: "Nahkaistuin",
    description: "Rei’itettyä nahkaa ja näkyvät tikkaukset.",
    alt: "Rei’itetystä nahasta tehty istuin, jossa on näkyvät tikkaukset, lämpimässä valossa.",
  },
};

const ar: Record<MediaId, MediaText> = {
  film: {
    overline: "فيديو",
    headline: "السيارة في المدينة",
    description: "عشر ثوانٍ من القيادة ليلًا.",
    alt: "فيلم لسيارة كوبيه رمادية: المصباح الأمامي والعجلة والمقصورة والمؤخرة، ثم السيارة وهي تسير في المدينة ليلًا.",
  },
  filmTall: {
    overline: "فيديو عمودي",
    headline: "السيارة في شارع مبلل",
    description: "فيديو عمودي لشارع في الليل.",
    alt: "فيلم عمودي لسيارة كوبيه رمادية: المصباح الأمامي والعجلة والمقصورة والمؤخرة، ثم السيارة في شارع مبلل ليلًا.",
  },
  front: {
    overline: "الجزء الخارجي",
    headline: "مقدمة السيارة",
    description: "مصباح أمامي مضاء داخل استوديو.",
    alt: "مقدمة سيارة رمادية داكنة داخل استوديو ومصباحها الأمامي مضاء.",
  },
  headlight: {
    overline: "الإضاءة",
    headline: "المصباح الأمامي",
    description: "خط ضوئي مائل.",
    alt: "لقطة قريبة لمصباح أمامي بخط ضوئي مائل.",
  },
  wheel: {
    overline: "العجلات",
    headline: "العجلة والمكابح",
    description: "أذرع نحيفة وملقط مكابح أحمر.",
    alt: "عجلة بأذرع نحيفة وملقط مكابح أحمر على سيارة فضية.",
  },
  mirror: {
    overline: "الجزء الخارجي",
    headline: "المرآة الجانبية",
    description: "غروب الشمس منعكسًا على المرآة.",
    alt: "مرآة جانبية رمادية ينعكس عليها غروب الشمس.",
  },
  spoiler: {
    overline: "الديناميكا الهوائية",
    headline: "الجناح الخلفي",
    description: "الجناح مرفوع والمصباح الخلفي مضاء.",
    alt: "جناح خلفي مرفوع ومصباح خلفي مضاء لسيارة رمادية.",
  },
  rear: {
    overline: "المؤخرة",
    headline: "مؤخرة السيارة",
    description: "شريط من الضوء الأحمر بعرض السيارة كاملًا.",
    alt: "مؤخرة سيارة رمادية داكنة يعبرها شريط من الضوء الأحمر.",
  },
  dashboard: {
    overline: "مقصورة القيادة",
    headline: "لوحة القيادة وأدوات التحكم",
    description: "عجلة قيادة وشاشات وإضاءة محيطية حمراء.",
    alt: "مقصورة سيارة داكنة فيها عجلة قيادة وشاشات وإضاءة محيطية حمراء.",
  },
  steeringWheel: {
    overline: "المقصورة الداخلية",
    headline: "عجلة قيادة رياضية",
    description: "بعلامة حمراء في أعلاها.",
    alt: "عجلة قيادة رياضية بعلامة حمراء في أعلاها.",
  },
  display: {
    overline: "الشاشة",
    headline: "أوضاع القيادة",
    description: "يُختار الوضع من الشاشة الوسطية.",
    alt: "شاشة وسطية تعرض أوضاع القيادة، ووضع Sport هو المختار.",
  },
  cabin: {
    overline: "المقصورة",
    headline: "المقاعد الأمامية",
    description: "مقاعد داكنة بخياطة حمراء.",
    alt: "مقاعد أمامية داكنة بخياطة حمراء في ضوء آخر النهار.",
  },
  seat: {
    overline: "المواد",
    headline: "مقعد من الجلد",
    description: "جلد مثقّب بخياطة ظاهرة.",
    alt: "مقعد من الجلد المثقّب بخياطة ظاهرة في ضوء دافئ.",
  },
};

const ja: Record<MediaId, MediaText> = {
  film: {
    overline: "動画",
    headline: "街を走る車",
    description: "夜の走行を10秒間。",
    alt: "グレーのクーペの映像。ヘッドライト、ホイール、室内、リア、そして夜の街を走る姿。",
  },
  filmTall: {
    overline: "縦長の動画",
    headline: "濡れた道の車",
    description: "夜の通りを映した縦長の動画。",
    alt: "グレーのクーペの縦長の映像。ヘッドライト、ホイール、室内、リア、そして濡れた夜の道を走る姿。",
  },
  front: {
    overline: "エクステリア",
    headline: "車のフロント",
    description: "スタジオで点灯したヘッドライト。",
    alt: "スタジオに置かれたダークグレーの車のフロント。ヘッドライトが点灯している。",
  },
  headlight: {
    overline: "ライト",
    headline: "ヘッドライト",
    description: "角度のついた光のライン。",
    alt: "角度のついた光のラインを持つヘッドライトのクローズアップ。",
  },
  wheel: {
    overline: "ホイール",
    headline: "ホイールとブレーキ",
    description: "細いスポークと赤いブレーキキャリパー。",
    alt: "細いスポークのホイールと赤いブレーキキャリパー。車体はシルバー。",
  },
  mirror: {
    overline: "エクステリア",
    headline: "ドアミラー",
    description: "ミラーに映り込む夕焼け。",
    alt: "夕焼けが映り込むグレーのドアミラー。",
  },
  spoiler: {
    overline: "エアロダイナミクス",
    headline: "リアウイング",
    description: "せり上がったウイングと点灯したテールランプ。",
    alt: "グレーの車の、せり上がったリアウイングと点灯したテールランプ。",
  },
  rear: {
    overline: "リア",
    headline: "車のリア",
    description: "車幅いっぱいに伸びる赤い光の帯。",
    alt: "赤い光の帯が走るダークグレーの車のリア。",
  },
  dashboard: {
    overline: "運転席",
    headline: "ダッシュボードと操作系",
    description: "ステアリング、スクリーン、赤いアンビエントライト。",
    alt: "ステアリング、スクリーン、赤いアンビエントライトのある暗い車内。",
  },
  steeringWheel: {
    overline: "インテリア",
    headline: "スポーツステアリング",
    description: "上部に赤いマーク入り。",
    alt: "上部に赤いマークが入ったスポーツステアリング。",
  },
  display: {
    overline: "スクリーン",
    headline: "ドライブモード",
    description: "モードはセンタースクリーンで選択。",
    alt: "ドライブモードを表示し、Sportが選ばれているセンタースクリーン。",
  },
  cabin: {
    overline: "キャビン",
    headline: "フロントシート",
    description: "赤いステッチの入ったダークカラーのシート。",
    alt: "夕方の光に照らされた、赤いステッチのダークカラーのフロントシート。",
  },
  seat: {
    overline: "マテリアル",
    headline: "レザーシート",
    description: "ステッチを見せたパーフォレーテッドレザー。",
    alt: "暖かい光の中の、ステッチを見せたパーフォレーテッドレザーのシート。",
  },
};

const zh: Record<MediaId, MediaText> = {
  film: {
    overline: "视频",
    headline: "城市中的汽车",
    description: "十秒夜间行驶。",
    alt: "一辆灰色双门轿跑的影片：大灯、轮毂、内饰、车尾，以及夜间驶过城市的画面。",
  },
  filmTall: {
    overline: "竖版视频",
    headline: "湿润街道上的汽车",
    description: "夜间街道的竖版视频。",
    alt: "一辆灰色双门轿跑的竖版影片：大灯、轮毂、内饰、车尾，以及夜间驶过湿润街道的画面。",
  },
  front: {
    overline: "外观",
    headline: "车头",
    description: "摄影棚内，大灯亮起。",
    alt: "摄影棚内一辆深灰色汽车的车头，大灯亮起。",
  },
  headlight: {
    overline: "灯光",
    headline: "前大灯",
    description: "一道带折角的光线。",
    alt: "大灯特写，带有折角的光线。",
  },
  wheel: {
    overline: "轮毂",
    headline: "轮毂与制动",
    description: "纤细轮辐与红色制动卡钳。",
    alt: "银色汽车上的细辐轮毂与红色制动卡钳。",
  },
  mirror: {
    overline: "外观",
    headline: "外后视镜",
    description: "镜中映着落日。",
    alt: "映着落日的灰色外后视镜。",
  },
  spoiler: {
    overline: "空气动力学",
    headline: "尾翼",
    description: "尾翼升起，尾灯点亮。",
    alt: "灰色汽车升起的尾翼与点亮的尾灯。",
  },
  rear: {
    overline: "车尾",
    headline: "汽车尾部",
    description: "横贯车身的红色光带。",
    alt: "深灰色汽车的车尾，带有一道红色光带。",
  },
  dashboard: {
    overline: "驾驶位",
    headline: "仪表台与操控",
    description: "方向盘、屏幕和红色氛围灯。",
    alt: "昏暗的车内，有方向盘、屏幕和红色氛围灯。",
  },
  steeringWheel: {
    overline: "内饰",
    headline: "运动型方向盘",
    description: "顶部带红色标记。",
    alt: "顶部带红色标记的运动型方向盘。",
  },
  display: {
    overline: "屏幕",
    headline: "驾驶模式",
    description: "在中控屏上选择模式。",
    alt: "中控屏显示驾驶模式，已选中 Sport。",
  },
  cabin: {
    overline: "座舱",
    headline: "前排座椅",
    description: "深色座椅，红色缝线。",
    alt: "傍晚光线下带红色缝线的深色前排座椅。",
  },
  seat: {
    overline: "材质",
    headline: "真皮座椅",
    description: "打孔皮革，外露缝线。",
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
