import Link from "next/link";
import { ShareResult } from "@/components/share-result";
import { buildMockCard, hashName } from "@/lib/commit-hero";

type SharePageProps = {
  params: Promise<{
    id: string;
  }>;
};

function parseUsername(id: string) {
  const decoded = decodeURIComponent(id);
  const [username] = decoded.split("-");
  return username || "octocat";
}

export default async function SharePage({ params }: SharePageProps) {
  const { id } = await params;
  const username = parseUsername(id);
  const isExpiredMock = id.includes("expired");
  const card = {
    ...buildMockCard(username, "balanced", "pixel", hashName(id)),
    id,
  };

  if (isExpiredMock) {
    return (
      <main className="page sharePage">
        <section className="expiredPanel">
          <p className="eyebrow">Shared Commit Hero</p>
          <h1>링크가 만료되었습니다</h1>
          <p>
            Commit Hero 공유 링크는 24시간 동안 유지됩니다. 같은 GitHub username으로
            새 카드를 다시 생성할 수 있습니다.
          </p>
          <div className="expiredQuest">
            <strong>퀘스트 실패 사유</strong>
            <span>공유 카드의 24시간 보관 시간이 종료되었습니다.</span>
          </div>
          <Link className="textLinkButton" href="/">
            새 카드 만들기
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className={`page sharePage style-${card.style}`}>
      <ShareResult card={card} />
    </main>
  );
}
