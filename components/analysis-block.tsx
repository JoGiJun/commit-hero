export function AnalysisBlock({ title, body }: { title: string; body: string }) {
  return (
    <article className="analysisBlock">
      <h2>{title}</h2>
      <p>{body}</p>
    </article>
  );
}
