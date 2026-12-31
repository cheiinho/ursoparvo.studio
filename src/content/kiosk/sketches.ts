/**
 * Every product as a line drawing, in parts that take the colours of whoever sells it.
 * One frame of 120 by 140 for all of them, standing on its lower edge.
 */

/** What a part is filled with: the paper, a light tone, a strong one, or nothing. */
export type Fill = "body" | "tone" | "mark" | "line";
export type Part = readonly [Fill, string];

export const SKETCH_FRAME = "0 0 120 140";

const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

const CAN: readonly Part[] = [
  ["body", "M40 13C40 17 33 18 33 25V121C33 128 40 129 41 137H79C80 129 87 128 87 121V25C87 18 80 17 80 13Z"],
  ["tone", "M40 13C40 8 80 8 80 13S40 18 40 13Z"],
  ["line", "M55 12.5H66M33 27C45 32 75 32 87 27M33 119C45 124 75 124 87 119"],
];

const teeth = "l4.25-4 4.25 4".repeat(8);
const BAG: readonly Part[] = [
  ["body", "M26 24C31 52 22 92 26 130H94C98 92 89 52 94 24Z"],
  ["tone", `M26 26V16${teeth}V26Z`],
  ["tone", "M26 128H94V137H26Z"],
  ["line", "M34 34C36 48 33 58 34 70M86 34C84 48 87 58 86 70"],
];
const CRISPS: Part = [
  "tone",
  "M36 112C36 103 52 100 58 106S54 122 46 121 36 118 36 112ZM60 110C62 101 80 99 84 107S78 121 70 121 59 117 60 110Z",
];

const CUP: readonly Part[] = [
  ["body", "M36 78H82L78 126C77 132 74 134 69 134H49C44 134 41 132 40 126Z"],
  ["line", "M81 88H88C97 88 97 110 87 112L79.5 113M24 137.5H96"],
];

const BOTTOM_BUN: Part = ["body", "M20 116H100V122C100 132 94 136 86 136H34C26 136 20 132 20 122Z"];
const TOP_BUN: Part = ["body", "M20 78C20 50 40 40 60 40S100 50 100 78Z"];
const LEAVES: Part = [
  "tone",
  "M15 84C18 78 102 78 105 84C105 92 96 92 93 87C90 94 80 94 77 87C74 94 64 94 61 87C58 94 48 94 45 87C42 94 32 94 29 87C26 92 15 92 15 84Z",
];

export const SKETCHES = {
  cola: [...CAN, ["mark", "M33 74C48 56 64 92 87 66V96C66 118 50 84 33 104Z"]],
  iceTea: [
    ...CAN,
    ["mark", circle(60, 78, 17)],
    ["tone", "M60 61C60 50 70 46 77 47C77 56 70 62 60 61Z"],
    ["line", "M60 62C55 72 56 84 60 94"],
  ],
  water: [
    ["body", "M51 17H69V25C69 36 82 40 82 54V128C82 134 79 137 74 137H46C41 137 38 134 38 128V54C38 40 51 36 51 25Z"],
    ["tone", "M49 4H71V17H49Z"],
    ["tone", "M38 62H82V98H38Z"],
    ["mark", "M60 67C65 74 68 78 68 82A8 8 0 0 1 52 82C52 78 55 74 60 67Z"],
    ["line", "M54.5 4V17M60 4V17M65.5 4V17M38 108C50 112 70 112 82 108M38 118C50 122 70 122 82 118"],
  ],
  vinegar: [
    ...BAG,
    ["mark", circle(60, 68, 21)],
    ["body", "M56 51H64V57C64 61 68 62 68 67V83H52V67C52 62 56 61 56 57Z"],
    ["line", "M52 71H68"],
    CRISPS,
  ],
  cheese: [
    ...BAG,
    ["mark", "M38 78L76 50C82 54 84 60 84 66V86H38Z"],
    ["line", "M38 78H83"],
    ["body", `${circle(52, 82, 3)}${circle(70, 70, 4)}`],
    CRISPS,
  ],
  ketchup: [
    ...BAG,
    ["mark", "M60 54C76 46 86 60 80 74C76 84 68 88 60 88S44 84 40 74C34 60 44 46 60 54Z"],
    ["tone", "M60 54L48 49L56 58L53 65L60 59L67 65L64 58L72 49Z"],
    CRISPS,
  ],
  espresso: [
    ...CUP,
    ["mark", "M37.5 96H80.5L78 126C77 132 74 134 69 134H49C44 134 41 132 40 126Z"],
    ["tone", "M37 91H81L80.5 97H37.5Z"],
    ["line", "M52 66C47 59 57 55 52 47M66 66C61 59 71 55 66 47"],
  ],
  double: [
    ...CUP,
    ["mark", "M36.5 87H81.3L78 126C77 132 74 134 69 134H49C44 134 41 132 40 126Z"],
    ["tone", "M36.2 81H81.7L81.3 87H36.6Z"],
    ["line", "M46 66C41 59 51 55 46 47M59 62C54 55 64 51 59 43M72 66C67 59 77 55 72 47"],
  ],
  decaf: [
    ...CUP,
    ["tone", "M37.5 96H80.5L78 126C77 132 74 134 69 134H49C44 134 41 132 40 126Z"],
    ["mark", "M59 102C70 102 72 120 59 124C46 120 48 102 59 102Z"],
    ["line", "M59 102C54 109 64 116 59 124M59 66C54 59 64 55 59 47"],
  ],
  burger: [
    BOTTOM_BUN,
    ["mark", "M22 98H98C105 98 105 116 98 116H22C15 116 15 98 22 98Z"],
    ["body", "M18 92H102L82 98L70 109L56 98H18Z"],
    LEAVES,
    TOP_BUN,
    ["line", "M40 58L44 55M56 50L61 50M74 54L78 57M50 65L54 63M68 65L73 66M85 68L88 71"],
  ],
  veggie: [
    BOTTOM_BUN,
    ["tone", "M22 104H98C104 104 104 116 98 116H22C16 116 16 104 22 104Z"],
    ["mark", "M24 94H54V104H24ZM58 94H96V104H58Z"],
    LEAVES,
    TOP_BUN,
    ["tone", "M60 40C52 28 62 16 78 16C80 30 74 40 60 40Z"],
    ["line", "M60 40C64 32 69 26 74 21M40 60L44 57M78 60L82 63"],
  ],
  bowl: [
    ["tone", "M20 82C14 62 30 54 40 62C44 48 62 50 62 64L60 84Z"],
    ["body", circle(74, 66, 17)],
    ["mark", `${circle(74, 66, 7)}${circle(34, 74, 7)}`],
    ["mark", "M88 82C88 70 104 66 106 82Z"],
    ["tone", "M46 82C46 70 62 70 62 82Z"],
    ["body", "M12 81H108C108 112 88 130 74 130H46C32 130 12 112 12 81Z"],
    ["line", "M44 130V137H76V130M20 96C44 101 76 101 100 96"],
  ],
  fries: [
    ["body", "M36 42L45 40L52 96L43 97ZM76 38L85 40L78 97L69 96Z"],
    ["tone", "M46 30H55V96H46ZM66 26L75 27L72 96H63Z"],
    ["body", "M56 36H65V96H56ZM28 56L36 53L46 96L38 98ZM86 52L94 55L83 98L75 96Z"],
    ["mark", "M30 78C42 92 78 92 90 78L82 137H38Z"],
    ["body", circle(60, 112, 11)],
  ],
  soup: [
    ["body", "M12 84H108C106 114 88 131 74 131H46C32 131 14 114 12 84Z"],
    ["mark", "M12 84C12 71 108 71 108 84S12 97 12 84Z"],
    ["tone", `${circle(44, 84, 4)}${circle(72, 81, 5)}${circle(58, 88, 3)}`],
    ["line", "M44 131V137H76V131M40 62C34 54 46 49 40 40M60 58C54 50 66 45 60 36M80 62C74 54 86 49 80 40"],
  ],
  cake: [
    ["body", "M14 84H106V134H14Z"],
    ["mark", "M14 100H106V108H14Z"],
    ["tone", "M14 84L78 58C96 58 106 70 106 84V92C100 98 96 88 90 92S82 98 76 92 66 88 60 92 52 98 46 92 36 88 30 92 20 96 14 92Z"],
    ["mark", circle(66, 54, 9)],
    ["line", "M66 45C66 36 72 32 78 31M8 137.5H112"],
  ],
  fruit: [
    ["tone", circle(46, 64, 15)],
    ["mark", circle(74, 60, 16)],
    ["body", circle(60, 46, 13)],
    ["line", "M60 33V46M60 46L50 53M60 46L70 53"],
    ["body", "M30 74H90L82 130C81 135 78 137 74 137H46C42 137 39 135 38 130Z"],
    ["tone", "M32.5 92H87.5L84.5 113H35.5Z"],
    ["line", "M26 74H94"],
  ],
  cream: [
    ["body", "M24 128C10 124 14 106 30 106C24 92 36 82 48 84C46 68 58 60 66 44C80 56 82 72 76 84C90 82 98 94 90 106C108 106 110 124 96 128Z"],
    ["line", "M30 106C44 114 76 114 90 106M48 84C56 90 68 90 76 84"],
  ],
  empty: [
    ["body", "M22 22H98V136H22Z"],
    ["line", "M60 65V93M46 79H74"],
  ],
} as const satisfies Record<string, readonly Part[]>;

export type SketchId = keyof typeof SKETCHES;
