import type { HeroCard } from "@/lib/commit-hero";

function getPageCss() {
  return Array.from(document.styleSheets)
    .map((sheet) => {
      try {
        return Array.from(sheet.cssRules)
          .map((rule) => rule.cssText)
          .join("\n");
      } catch {
        return "";
      }
    })
    .join("\n");
}

function downloadDataUrl(filename: string, dataUrl: string) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

async function downloadElementPng(card: HeroCard, element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  const width = Math.ceil(rect.width);
  const height = Math.ceil(rect.height);
  const scale = 2;
  const clone = element.cloneNode(true) as HTMLElement;
  const style = document.createElement("style");
  const wrapper = document.createElement("div");

  style.textContent = getPageCss();
  wrapper.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
  wrapper.style.width = `${width}px`;
  wrapper.style.height = `${height}px`;
  wrapper.style.background = "#0d1220";
  wrapper.append(style, clone);

  clone.style.width = `${width}px`;
  clone.style.height = `${height}px`;
  clone.style.margin = "0";
  clone.style.boxSizing = "border-box";

  const serialized = new XMLSerializer().serializeToString(wrapper);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <foreignObject width="100%" height="100%">${serialized}</foreignObject>
    </svg>
  `;
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () => reject(new Error("Failed to render card image."));
  });

  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const context = canvas.getContext("2d");
  if (!context) return;

  context.scale(scale, scale);
  context.drawImage(image, 0, 0, width, height);
  downloadDataUrl(`commit-hero-${card.username}.png`, canvas.toDataURL("image/png"));
}

function downloadFallbackPng(card: HeroCard) {
  const lines = [
    "Commit Hero",
    `@${card.username}`,
    card.title,
    `${card.heroClass} / Lv.${card.level} / ${card.rarity}`,
    `약점: ${card.weakness}`,
    `대표 언어: ${card.language}`,
    `생성일: ${card.generatedAt}`,
  ];

  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 1600;
  const context = canvas.getContext("2d");
  if (!context) return;

  const gradient = context.createLinearGradient(0, 0, 1200, 1600);
  gradient.addColorStop(0, "#172033");
  gradient.addColorStop(0.48, "#2a1849");
  gradient.addColorStop(1, "#17372f");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 1200, 1600);

  context.strokeStyle = "#f8d87a";
  context.lineWidth = 22;
  context.strokeRect(70, 70, 1060, 1460);

  context.fillStyle = "#fff8dc";
  context.font = "700 76px Arial";
  lines.forEach((line, index) => {
    context.fillText(line, 130, 190 + index * 140);
  });

  context.fillStyle = "#89f5d2";
  context.font = "600 54px Arial";
  card.stats.forEach((stat, index) => {
    context.fillText(`${stat.label} ${stat.value}`, 130, 1120 + index * 70);
  });

  downloadDataUrl(`commit-hero-${card.username}.png`, canvas.toDataURL("image/png"));
}

export async function downloadCardPng(card: HeroCard, element?: HTMLElement | null) {
  if (!element) {
    downloadFallbackPng(card);
    return;
  }

  try {
    await downloadElementPng(card, element);
  } catch {
    downloadFallbackPng(card);
  }
}
