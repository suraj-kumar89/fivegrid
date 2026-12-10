import { LOGOS } from "@/lib/logos";

export default function Marquee() {
  const items = [...LOGOS, ...LOGOS];
  return (
    <div className="mq" aria-hidden="true">
      <div className="track" id="mq">
        {items.map(([label, d], i) => (
          <span className="lg" key={i}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={d} />
            </svg>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
