"use client";

import Link from "next/link";
import { useRef } from "react";
import { AnalysisDetails } from "@/components/analysis-details";
import { HeroCardPreview } from "@/components/hero-card-preview";
import { ShareActions } from "@/components/share-actions";
import type { HeroCard } from "@/lib/commit-hero";

export function ShareResult({ card }: { card: HeroCard }) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <section className="shareHero">
        <div className="shareIntro">
          <p className="eyebrow">Shared Commit Hero</p>
          <h1>{card.displayName}</h1>
          <p className="shareUsername">@{card.username}</p>
          <div className="resultBadge">
            <span>{card.rarity}</span>
            <strong>{card.heroClass}</strong>
          </div>
          <p>
            링크를 가진 누구나 볼 수 있는 목업 상세 페이지입니다. 실제 저장소 연동 전에는
            URL의 id를 기준으로 카드를 재구성합니다.
          </p>
          <div className="shareMeta">
            <span>생성일 {card.generatedAt}</span>
            <span>만료일 {card.expiresAt}</span>
          </div>
          <ShareActions card={card} cardElement={cardRef.current} />
          <Link className="textLinkButton subtle" href="/">
            내 카드 만들기
          </Link>
        </div>
        <HeroCardPreview card={card} cardRef={cardRef} />
      </section>
      <section className="details shareDetails" aria-label="shared analysis detail">
        <AnalysisDetails card={card} />
      </section>
    </>
  );
}
