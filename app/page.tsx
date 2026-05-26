"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { AnalysisDetails } from "@/components/analysis-details";
import { downloadCardPng } from "@/components/card-actions";
import { HeroCardPreview } from "@/components/hero-card-preview";
import {
  buildGitHubCard,
  styleOptions,
  toneOptions,
  type CardStyle,
  type HeroCard,
  type Tone,
} from "@/lib/commit-hero";
import { fetchGitHubPublicData, GitHubLookupError } from "@/lib/github";

export default function Home() {
  const [username, setUsername] = useState("");
  const [tone, setTone] = useState<Tone>("balanced");
  const [style, setStyle] = useState<CardStyle>("pixel");
  const [isLoading, setIsLoading] = useState(false);
  const [card, setCard] = useState<HeroCard | null>(null);
  const [error, setError] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);

  const shareUrl = useMemo(() => {
    if (!card) return "";
    return `${window.location.origin}/share/${encodeURIComponent(card.id)}`;
  }, [card]);

  async function generateCard(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const cleanUsername = username.trim().replace(/^@/, "");

    if (!cleanUsername) {
      setError("용사의 이름이 비어 있습니다. GitHub username을 다시 입력하세요.");
      return;
    }

    setError("");
    setIsLoading(true);

    window.setTimeout(async () => {
      try {
        const { profile, repos } = await fetchGitHubPublicData(cleanUsername);
        setCard(buildGitHubCard(profile, repos, tone, style, Date.now()));
      } catch (error) {
        if (error instanceof GitHubLookupError) {
          setError(error.message);
        } else {
          setError("GitHub 던전 탐험에 실패했습니다. 잠시 후 다시 시도해주세요.");
        }
      }
      setIsLoading(false);
    }, 720);
  }

  async function copyShareUrl() {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
  }

  return (
    <main className={`page style-${style}`}>
      <section className="hero">
        <div className="heroPanel">
          <p className="eyebrow">GitHub RPG Card Generator</p>
          <h1>Commit Hero</h1>
          <form className="summonForm" onSubmit={generateCard}>
            <label htmlFor="username">GitHub username</label>
            <div className="inputRow">
              <input
                id="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="torvalds"
                autoComplete="off"
              />
              <button type="submit" disabled={isLoading}>
                {isLoading ? "탐험 중" : "소환"}
              </button>
            </div>
          </form>
          <div className="controls" aria-label="card options">
            <div className="segmented">
              {toneOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={tone === option.value ? "active" : ""}
                  onClick={() => setTone(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <div className="segmented">
              {styleOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={style === option.value ? "active" : ""}
                  onClick={() => setStyle(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <div className="statePanel" aria-live="polite">
            {isLoading && (
              <div className="loadingState">
                <span className="loader" aria-hidden="true" />
                <p>커밋 던전 탐험 중...</p>
              </div>
            )}
            {!isLoading && !card && !error && (
              <p className="hint">username 하나로 RPG 개발자 카드를 미리 소환해보세요.</p>
            )}
            {error && <p className="error">던전 입구가 열리지 않았습니다. {error}</p>}
          </div>
        </div>
        <HeroCardPreview card={card} cardRef={cardRef} />
      </section>

      {card && (
        <section className="details" aria-label="analysis detail">
          <div className="actionBar">
            <button type="button" onClick={() => downloadCardPng(card, cardRef.current)}>
              PNG 다운로드
            </button>
            <button type="button" onClick={copyShareUrl}>
              공유 링크 복사
            </button>
            <button type="button" onClick={() => generateCard()}>
              다시 생성
            </button>
          </div>
          <div className="shareNotice">
            <span>공유 링크는 24시간 동안 유지됩니다.</span>
            <strong>{shareUrl}</strong>
          </div>
          <AnalysisDetails card={card} />
        </section>
      )}
    </main>
  );
}
