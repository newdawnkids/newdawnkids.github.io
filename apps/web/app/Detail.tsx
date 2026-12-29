import Link from "next/link";
import { notFound } from "next/navigation";
import { getPool } from "@/lib/db";
import PrintButton from "./PrintButton";

const sections: [string, string][] = [
  ["safety", "Safety first"], ["intro", ""], ["objectives", "What you will learn"], ["materials", "Materials"],
  ["prep", "Get ready"], ["question", "Big question"], ["predictionPrompt", "Make a prediction"], ["instructions", ""],
  ["items", ""], ["prompt", ""], ["questions", ""], ["steps", "Steps"], ["science", "Why it happens"], ["facts", "Did you know?"],
  ["everyday", "In everyday life"], ["thinkFurther", "Think further"]
];

export default async function Detail({ slug, back }: { slug: string; back: string }) {
  const { rows } = await getPool().query(
    "SELECT title, subject, age_group, seo_description, details FROM content_items WHERE slug = $1", [slug]);
  const item = rows[0];
  if (!item) notFound();
  const d = item.details || {};

  return (
    <main className="sheet">
      <Link href={back} className="no-print">← Back</Link>
      <h1>{item.title}</h1>
      <p><span className="tag">{item.subject}</span><span className="tag">{item.age_group}</span>
        {d.time && <span className="tag">{d.time}</span>}</p>
      <PrintButton />
      {!item.details && <p>{item.seo_description} Full instructions are not added yet.</p>}
      {sections.map(([key, heading]) => d[key] && (
        <section key={key} className={key === "safety" ? "safety" : undefined}>
          {heading && <h2>{heading}</h2>}
          {!Array.isArray(d[key]) ? <p>{d[key]}</p>
            : key === "steps" ? <ol>{d[key].map((x: string) => <li key={x}>{x}</li>)}</ol>
            : <ul className={key === "items" || key === "questions" ? "questions" : undefined}>{d[key].map((x: string, i: number) => <li key={i}>{x}</li>)}</ul>}
        </section>
      ))}
      {d.prompt && d.type === "draw" && <div className="drawbox" />}
      {d.cards && (
        <div className="grid">{d.cards.map((c: { icon: string; label: string; text: string }, i: number) => (
          <div className="card" key={i}><div style={{ fontSize: "2rem" }} aria-hidden="true">{c.icon}</div><h3>{c.label}</h3><p>{c.text}</p></div>
        ))}</div>
      )}
      {d.rows && (
        <table>
          <thead><tr>{d.headers?.map((h: string) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{d.rows.map((r: string[], i: number) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
        </table>
      )}
    </main>
  );
}
