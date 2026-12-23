// Section title with its numbered brick and a one-line lead
export function SectionHead({ n, title, lead }: { n: number; title: string; lead: string }) {
  return (
    <>
      <div className="plate" aria-hidden="true" />
      <div className="section-head">
        <div className="section-title">
          <span className="section-number">{n}</span>
          <h2>{title}</h2>
        </div>
        <p className="lead">{lead}</p>
      </div>
    </>
  );
}
