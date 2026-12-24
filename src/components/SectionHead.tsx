import { Plate } from "./Plate";
import { Headline } from "./Text";

// Section title with its numbered brick and a one-line lead
export function SectionHead({ n, title, lead }: { n: number; title: string; lead: string }) {
  return (
    <>
      <Plate />
      <div className="section-head">
        <div className="section-title">
          <span className="section-number">{n}</span>
          <Headline parts={[title]} />
        </div>
        <p className="lead">{lead}</p>
      </div>
    </>
  );
}
