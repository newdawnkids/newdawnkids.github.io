import Link from "next/link";
export type Item = { id: string; slug: string; title: string; subject: string; age_group: string; seo_description: string | null };
export type Filters = { q?: string; subject?: string; age?: string };

function fitsAge(group: string, age: number) {
  const m = group.match(/Ages (\d+)\D+(\d+)/);
  return !m || (age >= Number(m[1]) && age <= Number(m[2]));
}

export default function Catalog({ title, path, items, filters }: { title: string; path: string; items: Item[]; filters: Filters }) {
  const q = (filters.q || "").toLowerCase();
  const subjects = [...new Set(items.map((i) => i.subject))].sort();
  const shown = items.filter((i) =>
    `${i.title} ${i.seo_description}`.toLowerCase().includes(q) &&
    (!filters.subject || i.subject === filters.subject) &&
    (!filters.age || fitsAge(i.age_group, Number(filters.age))));

  return (
    <main>
      <h1>{title}</h1>
      <form className="search" action={path} key={JSON.stringify(filters)}>
        <input name="q" type="search" defaultValue={filters.q} placeholder="Search" aria-label="Search" />
        <select name="subject" defaultValue={filters.subject || ""} aria-label="Subject">
          <option value="">All subjects</option>
          {subjects.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select name="age" defaultValue={filters.age || ""} aria-label="Age">
          <option value="">All ages</option>
          {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((a) => <option key={a} value={a}>Age {a}</option>)}
        </select>
        <button>Show</button>
      </form>
      <p>{shown.length} {shown.length === 1 ? "result" : "results"}. <a href={path}>Clear filters</a></p>
      <div className="grid">
        {shown.map((i) => (
          <Link className="card" key={i.id} href={`/${i.slug}`}>
            <span className="tag">{i.subject}</span>
            <span className="tag">{i.age_group}</span>
            <h2>{i.title}</h2>
            <p>{i.seo_description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
