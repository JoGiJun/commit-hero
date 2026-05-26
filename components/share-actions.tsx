"use client";

import { downloadCardPng } from "@/components/card-actions";
import type { HeroCard } from "@/lib/commit-hero";

export function ShareActions({
  card,
  cardElement,
}: {
  card: HeroCard;
  cardElement?: HTMLElement | null;
}) {
  async function copyCurrentUrl() {
    await navigator.clipboard.writeText(window.location.href);
  }

  return (
    <div className="actionBar">
      <button type="button" onClick={() => downloadCardPng(card, cardElement)}>
        PNG 다운로드
      </button>
      <button type="button" onClick={copyCurrentUrl}>
        공유 링크 복사
      </button>
    </div>
  );
}
