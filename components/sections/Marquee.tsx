import { getTranslations } from "next-intl/server";

export async function Marquee() {
  const t = await getTranslations();
  const items = t.raw("marquee") as string[];
  const loop = [...items, ...items];

  return (
    <div className="mq" aria-hidden>
      <div className="mq-track">
        {loop.map((item, i) => (
          <span key={`${item}-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
