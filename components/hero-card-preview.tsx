import type { HeroCard } from "@/lib/commit-hero";
import { sampleCard } from "@/lib/commit-hero";

export function HeroCardPreview({
  card,
  cardRef,
}: {
  card?: HeroCard | null;
  cardRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const preview = card ?? sampleCard;

  return (
    <div className="cardShell" ref={cardRef}>
      <div className="cardTop">
        <span>{preview.rarity}</span>
        <span>{preview.generatedAt}</span>
      </div>
      <div className="avatarFrame" aria-hidden="true">
        {preview.avatarUrl ? (
          <img
            className="profileAvatar"
            src={preview.avatarUrl}
            alt=""
            crossOrigin="anonymous"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="pixelHero">
            <span />
            <span />
            <span />
          </div>
        )}
      </div>
      <div className="cardIdentity">
        <p className="displayName">{preview.displayName}</p>
        <p>@{preview.username}</p>
        <h2>{preview.heroClass}</h2>
        <strong>Lv. {preview.level}</strong>
      </div>
      <p className="cardTitle">{preview.title}</p>
      <div className="miniStats">
        {preview.stats.slice(0, 4).map((stat) => (
          <div key={stat.label}>
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
          </div>
        ))}
      </div>
      <div className="weakness">
        <span>약점</span>
        <strong>{preview.weakness}</strong>
      </div>
      <div className="cardFooter">
        <span>{preview.language}</span>
        <span>24H SHARE</span>
      </div>
    </div>
  );
}
