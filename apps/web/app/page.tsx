import Link from "next/link";

const subjects = [
  ["🔢", "Mathematics"], ["📚", "English"], ["🔬", "Science"], ["🧱", "STEM Lab"],
  ["🎨", "Creative Studio"], ["🧩", "Inclusive Learning"], ["🍎", "Teacher’s Corner"], ["🏡", "Parent’s Corner"]
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <h1>Where little minds explore big ideas</h1>
        <p>Free printables and hands-on experiments for home and classroom.</p>
        <form className="search" action="/printables">
          <input name="q" type="search" placeholder="Try “tracing” or “fractions”" aria-label="Search printables" />
          <button>Search</button>
        </form>
        <Link href="/experiments">Or try an experiment →</Link>
      </section>
      <h2>Explore by subject</h2>
      <div className="grid">
        {subjects.map(([icon, name]) => (
          <Link key={name} className="card" href={`/printables?subject=${encodeURIComponent(name)}`}>
            <div style={{ fontSize: "2.2rem" }} aria-hidden="true">{icon}</div>
            <h3>{name}</h3>
          </Link>
        ))}
      </div>
    </main>
  );
}
