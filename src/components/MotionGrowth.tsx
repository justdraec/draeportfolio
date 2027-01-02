import { useEffect, useRef, useState } from "react";
import type { MotionInsights } from "@/data/motionStory";

/** Rounds down, so a count is never shown higher than it is. */
const short = (n: number) =>
  n >= 1e6 ? `${Math.floor(n / 1e5) / 10}M` : n >= 1e3 ? `${Math.floor(n / 1e3)}K` : `${n}`;

/** "12 Dec" in full: "12 December". */
const fullDate = (date: string) => date.replace("Dec", "December").replace("Jan", "January");

/** Total views climbing day by day, with the two videos that made the jump marked on the line. */
const GrowthChart = ({ days, marks }: Pick<MotionInsights, "days" | "marks">) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1000);
  const [active, setActive] = useState<number | null>(null);

  // Drawn at its real width, so the words stay readable on a phone.
  useEffect(() => {
    const box = boxRef.current;
    if (!box || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(260, entry.contentRect.width)));
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  const phone = width < 600;
  const height = phone ? 270 : 340;
  const right = width - (phone ? 58 : 64);
  const floor = height - 30;
  const last = days.length - 1;
  const total = days[last].total;
  const x = (i: number) => 4 + (i * (right - 4)) / last;
  const y = (v: number) => 34 + (1 - v / (total * 1.03)) * (floor - 34);
  const line = days.map((d, i) => `${i ? "L" : "M"}${x(i)},${y(d.total)}`).join("");

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const i = Math.round((e.clientX - e.currentTarget.getBoundingClientRect().left - 4) / ((right - 4) / last));
    setActive(Math.max(0, Math.min(last, i)));
  };

  return (
    <div ref={boxRef} className="mreel-chart" onPointerMove={onMove} onPointerDown={onMove} onPointerLeave={() => setActive(null)}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Total views from ${fullDate(days[0].date)} to ${fullDate(days[last].date)}, rising to ${short(total)}`}
      >
        <line x1={4} x2={right} y1={floor} y2={floor} stroke="#ffffff40" />
        <path d={`${line}L${x(last)},${floor}L${x(0)},${floor}Z`} fill="#ff5a36" opacity={0.22} />
        <path d={line} fill="none" stroke="#ff5a36" strokeWidth={phone ? 3 : 4} strokeLinejoin="round" />
        {marks.map((m) => {
          const i = days.findIndex((d) => d.date === m.date);
          const top = y(days[i].total);
          // Low on the chart, the words sit above the line instead of across it.
          const lift = top > floor - 40 ? 38 : 0;
          return (
            <g key={m.label}>
              <line x1={x(i)} x2={x(i)} y1={top} y2={floor} stroke="#ffffff40" />
              <circle cx={x(i)} cy={top} r={6} fill="#ff5a36" stroke="#250802" strokeWidth={2} />
              <text textAnchor="end" x={x(i) - 14} y={top - 2 - lift} fontWeight={700}>{m.label}</text>
              <text textAnchor="end" x={x(i) - 14} y={top + 17 - lift} className="is-quiet">{`posted ${phone ? m.date : fullDate(m.date)}`}</text>
            </g>
          );
        })}
        <circle cx={x(last)} cy={y(total)} r={6} fill="#fff" />
        <text x={x(last) + 12} y={y(total) + 6} fontWeight={700} className="is-total">{short(total)}</text>
        <text x={x(0)} y={height - 6} className="is-quiet">{days[0].date}</text>
        <text textAnchor="end" x={x(last)} y={height - 6} className="is-quiet">{days[last].date}</text>
        {active !== null && <line x1={x(active)} x2={x(active)} y1={34} y2={floor} stroke="#fff" />}
      </svg>
      {active !== null && (
        <div className="mreel-tip" style={{ left: Math.min(width - 90, Math.max(90, x(active))), top: Math.max(64, y(days[active].total)) }}>
          <strong>{short(days[active].total)} total views</strong>
          <span>
            {fullDate(days[active].date)}, +{short(days[active].total - (days[active - 1]?.total ?? 0))} that day
          </span>
        </div>
      )}
      <table className="sr-only">
        <caption>Total views by day</caption>
        <tbody>
          {days.map((d) => (
            <tr key={d.date}>
              <th scope="row">{fullDate(d.date)}</th>
              <td>{d.total.toLocaleString("en-US")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/** What the videos did for the page as a whole. */
const MotionGrowth = ({ insights }: { insights: MotionInsights }) => (
  <section aria-label="Views so far" className="mreel-growth">
    <div className="mreel-growth-top">
      <h2 className="font-display uppercase">
        {insights.headline.map((line) => (
          <span key={line} className="block">{line}{" "}</span>
        ))}
      </h2>
      <p>{insights.line}</p>
    </div>
    <GrowthChart days={insights.days} marks={insights.marks} />
    <dl>
      {insights.stats.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd className="font-display">{s.value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default MotionGrowth;
