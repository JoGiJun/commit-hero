import { AnalysisBlock } from "@/components/analysis-block";
import type { HeroCard } from "@/lib/commit-hero";

export function AnalysisDetails({ card }: { card: HeroCard }) {
  return (
    <>
      <div className="analysisGrid">
        <AnalysisBlock title="강점 요약" body={card.summary} />
        <AnalysisBlock title="클래스 산정 이유" body={card.reason} />
        <AnalysisBlock
          title="약점 설명"
          body={`${card.weakness}. 다만 이 약점은 치명타가 아니라 성장 퀘스트에 가깝습니다.`}
        />
        <AnalysisBlock
          title="대표 언어"
          body={`${card.language} 계열 퀘스트에서 가장 높은 숙련도가 감지되었습니다.`}
        />
      </div>
      <div className="statPanel">
        <h2>스탯 설명</h2>
        {card.stats.map((stat) => (
          <div className="statLine" key={stat.label}>
            <span>{stat.label}</span>
            <div className="bar" aria-hidden="true">
              <div style={{ width: `${stat.value}%` }} />
            </div>
            <strong>{stat.value}</strong>
          </div>
        ))}
      </div>
    </>
  );
}
