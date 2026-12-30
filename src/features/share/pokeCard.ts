import sloganImage from "@/assets/images/slogan.svg";
import logoImage from "@/assets/logo/logo_fitpoke.svg";
import symbolImage from "@/assets/logo/symbol.svg";
import type { OrderLine } from "@/features/bowl/bowl";

export interface PokeCard {
  readonly name: string;
  /** 없으면 심볼을 그린다. */
  readonly photo: string | undefined;
  readonly lines: readonly OrderLine[];
}

const WIDTH = 1080;
const HEIGHT = 1920;
const MARGIN = 88;
const CURVE_TOP = 600;
const CURVE_DEPTH = 150;
const BOWL_Y = 640;
const BOWL_RADIUS = 322;
const RIM = 14;
const DISC_RADIUS = 380;
const ROWS_TOP = 1270;
const ROWS_BOTTOM = 1780;
const LINE_HEIGHT = 50;
const ROW_GAP = 28;
const VALUE_WIDTH = 660;
const FONT = '"Pretendard Variable", "Apple SD Gothic Neo", sans-serif';
const LABEL = "나만의 포케";
const TAGLINE = "Feel good, Fit better";

const token = (name: string): string =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** decode()는 화면을 그리는 시점까지 미뤄져 멈춘 듯 보일 수 있어 load만 기다린다. */
const loadImage = (src: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Failed to load image: ${src.slice(0, 80)}`));
    image.src = src;
  });

/** 재료 이름이 줄 중간에서 끊기지 않게 나누고, 넘치는 줄은 줄임표로 줄인다. */
function wrap(
  ctx: CanvasRenderingContext2D,
  value: string,
  maxLines: number
): readonly string[] {
  const fits = (line: string) => ctx.measureText(line).width <= VALUE_WIDTH;
  const lines = value.split(", ").reduce<readonly string[]>((done, word) => {
    const last = done.at(-1);
    if (last === undefined) return [word];
    const joined = `${last}, ${word}`;
    return fits(`${joined} …`) ? [...done.slice(0, -1), joined] : [...done, word];
  }, []);
  return lines.length <= maxLines
    ? lines
    : lines
        .slice(0, maxLines)
        .map((line, index) => (index === maxLines - 1 ? `${line} …` : line));
}

/** 인스타 스토리 비율(9:16)의 포케 카드. 신체 정보와 목표 칼로리는 넣지 않는다. */
export async function renderPokeCard({ name, photo, lines }: PokeCard): Promise<File> {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not supported");

  const glyphs = [
    LABEL, TAGLINE, name, "…", ...lines.flatMap(({ title, value }) => [title, value]),
  ].join("");
  const [logo, symbol, slogan, bowl] = await Promise.all([
    loadImage(logoImage),
    loadImage(symbolImage),
    loadImage(sloganImage),
    photo ? loadImage(photo) : null,
    ...[500, 700].map((weight) => document.fonts.load(`${weight} 40px ${FONT}`, glyphs)),
  ] as const);

  const text = (value: string, x: number, y: number, size: number, color: string, weight = 700) => {
    ctx.font = `${weight} ${size}px ${FONT}`;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  };
  const center = WIDTH / 2;
  const lime = token("--lime");

  // 바탕. 아래쪽 초록은 심볼의 그릇 곡선으로 시작한다.
  ctx.fillStyle = token("--canvas");
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = token("--green");
  ctx.beginPath();
  ctx.moveTo(0, CURVE_TOP);
  ctx.quadraticCurveTo(center, CURVE_TOP + CURVE_DEPTH * 2, WIDTH, CURVE_TOP);
  ctx.lineTo(WIDTH, HEIGHT);
  ctx.lineTo(0, HEIGHT);
  ctx.fill();

  // 초록 바탕에 은은하게 비치는 붓글씨 슬로건
  ctx.save();
  ctx.clip();
  ctx.globalAlpha = 0.07;
  const sloganWidth = 1040;
  ctx.drawImage(
    slogan,
    center - sloganWidth / 2 + 10,
    HEIGHT - (slogan.height / slogan.width) * sloganWidth + 60,
    sloganWidth,
    (slogan.height / slogan.width) * sloganWidth
  );
  ctx.restore();

  const logoWidth = 300;
  const logoHeight = (logo.height / logo.width) * logoWidth;
  ctx.drawImage(logo, center - logoWidth / 2, 110, logoWidth, logoHeight);

  // 라임 원반 위에 그림자와 흰 테두리를 둘러, 잘라낸 사진이 실제 그릇처럼 놓이게 한다.
  const circle = (radius: number) => {
    ctx.beginPath();
    ctx.arc(center, BOWL_Y, radius, 0, Math.PI * 2);
  };
  circle(DISC_RADIUS);
  ctx.fillStyle = lime;
  ctx.fill();
  for (const [blur, offset, alpha] of [
    [70, 40, 0.38],
    [16, 8, 0.25],
  ] as const) {
    ctx.save();
    ctx.shadowColor = `rgb(15 24 34 / ${alpha})`;
    ctx.shadowBlur = blur;
    ctx.shadowOffsetY = offset;
    circle(BOWL_RADIUS + RIM);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.restore();
  }

  // 포케 사진
  ctx.save();
  circle(BOWL_RADIUS);
  ctx.fillStyle = token("--lime-soft");
  ctx.fill();
  ctx.clip();
  if (bowl) {
    ctx.drawImage(
      bowl,
      center - BOWL_RADIUS,
      BOWL_Y - BOWL_RADIUS,
      BOWL_RADIUS * 2,
      BOWL_RADIUS * 2
    );
  } else {
    const width = BOWL_RADIUS * 0.8;
    const height = (symbol.height / symbol.width) * width;
    ctx.drawImage(symbol, center - width / 2, BOWL_Y - height / 2, width, height);
  }
  // 그릇 안쪽으로 드리운 그늘
  const shade = ctx.createRadialGradient(
    center, BOWL_Y, BOWL_RADIUS * 0.86, center, BOWL_Y, BOWL_RADIUS
  );
  shade.addColorStop(0, "rgb(15 24 34 / 0)");
  shade.addColorStop(1, "rgb(15 24 34 / 0.28)");
  ctx.fillStyle = shade;
  ctx.fill();
  ctx.restore();

  // 이름과 구성
  ctx.textAlign = "center";
  text(LABEL, center, 1080, 36, lime);
  text(name, center, 1182, 84, "#ffffff");

  ctx.font = `700 36px ${FONT}`;
  const layout = (maxLines: number) =>
    lines.map(({ title, value }) => ({ title, values: wrap(ctx, value, maxLines) }));
  const heightOf = (rows: ReturnType<typeof layout>) =>
    rows.reduce((sum, { values }) => sum + values.length * LINE_HEIGHT + ROW_GAP, 0);
  const roomy = layout(2);
  const rows = heightOf(roomy) <= ROWS_BOTTOM - ROWS_TOP ? roomy : layout(1);

  let y = ROWS_TOP;
  for (const { title, values } of rows) {
    ctx.strokeStyle = "rgb(255 255 255 / 0.22)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(MARGIN, y - ROW_GAP / 2);
    ctx.lineTo(WIDTH - MARGIN, y - ROW_GAP / 2);
    ctx.stroke();
    ctx.textAlign = "left";
    text(title, MARGIN, y + 37, 34, "rgb(255 255 255 / 0.75)", 500);
    ctx.textAlign = "right";
    for (const value of values) {
      text(value, WIDTH - MARGIN, y + 37, 36, "#ffffff");
      y += LINE_HEIGHT;
    }
    y += ROW_GAP;
  }

  ctx.textAlign = "center";
  text(TAGLINE, center, HEIGHT - 72, 34, lime, 500);

  // toBlob은 브라우저가 한가할 때까지 미뤄져 몇 초씩 걸릴 수 있어 바로 변환한다.
  const blob = await (await fetch(canvas.toDataURL("image/png"))).blob();
  return new File([blob], "fitpoke.png", { type: "image/png" });
}
