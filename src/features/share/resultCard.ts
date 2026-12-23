import heroImage from "@/assets/images/hero.jpg";
import logoImage from "@/assets/logo/logo_fitpoke.png";
import type { Macros } from "@/features/bowl/bowl";

export interface ResultCard {
  readonly badge: string;
  readonly caloriesLabel: string;
  readonly macros: Macros;
  readonly menuLabel: string;
  readonly menuName: string;
  readonly ingredients: readonly string[];
}

const WIDTH = 1080;
const HEIGHT = 1920;
const MARGIN = 72;
const PADDING = 56;
const CARD_WIDTH = WIDTH - MARGIN * 2;
const INNER_WIDTH = CARD_WIDTH - PADDING * 2;
const HERO_HEIGHT = 640;
/** 메뉴 이름과 재료를 합친 줄 수. 넘으면 카드가 맨 아래 문구와 겹친다. */
const MAX_MENU_LINES = 4;
const FONT = '"Noto Sans KR Variable", "Apple SD Gothic Neo", sans-serif';
const TAGLINE = "내 목표에 맞춘 포케 한 그릇";

const token = (name: string): string =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

async function loadImage(src: string): Promise<HTMLImageElement> {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

/** 단어가 줄 중간에서 끊기지 않게 나눈다. */
function wrap(
  ctx: CanvasRenderingContext2D,
  words: readonly string[],
  separator: string
): readonly string[] {
  return words.reduce<readonly string[]>((lines, word) => {
    const last = lines.at(-1);
    if (last === undefined) return [word];
    const joined = `${last}${separator}${word}`;
    return ctx.measureText(joined).width <= INNER_WIDTH
      ? [...lines.slice(0, -1), joined]
      : [...lines, word];
  }, []);
}

/** 인스타 스토리 비율(9:16)의 결과 카드. 신체 정보는 넣지 않는다. */
export async function renderResultCard(card: ResultCard): Promise<File> {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not supported");

  const { badge, caloriesLabel, macros, menuLabel, menuName, ingredients } = card;
  const macroRows = [
    { label: "탄수화물", grams: macros.carbs, kcal: macros.carbs * 4, color: token("--lime") },
    { label: "단백질", grams: macros.protein, kcal: macros.protein * 4, color: "#ffffff" },
    { label: "지방", grams: macros.fat, kcal: macros.fat * 9, color: token("--fat") },
  ];
  const glyphs = [
    TAGLINE, badge, caloriesLabel, menuLabel, menuName, ...ingredients,
    ...macroRows.map(({ label }) => label), "0123456789,kcalg·…",
  ].join("");
  const [hero, logo] = await Promise.all([
    loadImage(heroImage),
    loadImage(logoImage),
    ...[500, 700].map((weight) => document.fonts.load(`${weight} 40px ${FONT}`, glyphs)),
  ] as const);

  const ink = token("--ink");
  const mutedOnInk = token("--ink-muted");
  const muted = token("--muted-foreground");

  const setFont = (size: number, weight: number) => {
    ctx.font = `${weight} ${size}px ${FONT}`;
  };
  /** y는 글자의 기준선. 그린 글자의 폭을 돌려준다. */
  const text = (value: string, x: number, y: number, size: number, color: string, weight = 700) => {
    setFont(size, weight);
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
    return ctx.measureText(value).width;
  };
  const box = (x: number, y: number, w: number, h: number, radius: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fill();
  };

  // 배경과 음식 사진
  box(0, 0, WIDTH, HEIGHT, 0, token("--canvas"));
  const scale = Math.max(WIDTH / hero.width, HERO_HEIGHT / hero.height);
  const heroWidth = hero.width * scale;
  const heroHeight = hero.height * scale;
  ctx.drawImage(
    hero,
    (WIDTH - heroWidth) / 2,
    (HERO_HEIGHT - heroHeight) / 2,
    heroWidth,
    heroHeight
  );
  box(0, HERO_HEIGHT - 56, WIDTH, HEIGHT, 56, token("--canvas"));

  // 로고 (이미지 안의 좌우 여백 때문에 가운데 정렬)
  const logoWidth = 340;
  const logoHeight = (logo.height / logo.width) * logoWidth;
  ctx.drawImage(logo, (WIDTH - logoWidth) / 2, HERO_HEIGHT - 20, logoWidth, logoHeight);

  // 칼로리와 탄단지
  const left = MARGIN + PADDING;
  const nutritionTop = 780;
  box(MARGIN, nutritionTop, CARD_WIDTH, 570, 44, ink);
  setFont(34, 700);
  box(left, nutritionTop + 52, ctx.measureText(badge).width + 56, 66, 33, token("--lime"));
  text(badge, left + 28, nutritionTop + 97, 34, ink);
  text(caloriesLabel, left, nutritionTop + 180, 36, mutedOnInk, 500);
  const caloriesWidth = text(
    Math.round(macros.calories).toLocaleString(),
    left - 4,
    nutritionTop + 316,
    144,
    "#ffffff"
  );
  text("kcal", left + caloriesWidth + 16, nutritionTop + 316, 52, token("--lime"));

  const energy = macroRows.reduce((sum, { kcal }) => sum + kcal, 0);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(left, nutritionTop + 366, INNER_WIDTH, 30, 15);
  ctx.clip();
  let barLeft = left;
  for (const { kcal, color } of macroRows) {
    const share = energy > 0 ? (kcal / energy) * INNER_WIDTH : 0;
    box(barLeft, nutritionTop + 366, Math.max(share - 5, 0), 30, 0, color);
    barLeft += share;
  }
  ctx.restore();
  macroRows.forEach(({ label, grams, color }, index) => {
    const x = left + (INNER_WIDTH / 3) * index;
    box(x, nutritionTop + 436, 16, 16, 8, color);
    text(label, x + 28, nutritionTop + 456, 32, mutedOnInk, 500);
    text(`${Math.round(grams)}g`, x, nutritionTop + 520, 54, "#ffffff");
  });

  // 메뉴
  setFont(50, 700);
  const nameLines = wrap(ctx, menuName.split(" "), " ");
  setFont(34, 500);
  const allLines = wrap(ctx, ingredients, " · ");
  const maxIngredientLines = Math.max(MAX_MENU_LINES - nameLines.length, 1);
  const ingredientLines = allLines
    .slice(0, maxIngredientLines)
    .map((line, index) =>
      index === maxIngredientLines - 1 && allLines.length > maxIngredientLines
        ? `${line} …`
        : line
    );
  const menuTop = nutritionTop + 570 + 32;
  const menuHeight = 152 + nameLines.length * 66 + ingredientLines.length * 52;
  box(MARGIN, menuTop, CARD_WIDTH, menuHeight, 44, "#ffffff");
  ctx.strokeStyle = token("--border");
  ctx.lineWidth = 3;
  ctx.stroke();
  let y = menuTop + 78;
  text(menuLabel, left, y, 32, muted, 500);
  y += 6;
  for (const line of nameLines) {
    y += 66;
    text(line, left, y, 50, ink);
  }
  y += 10;
  for (const line of ingredientLines) {
    y += 52;
    text(line, left, y, 34, muted, 500);
  }

  ctx.textAlign = "center";
  text(TAGLINE, WIDTH / 2, HEIGHT - 76, 34, muted, 500);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/png")
  );
  if (!blob) throw new Error("Failed to create image");
  return new File([blob], "fitpoke.png", { type: "image/png" });
}
