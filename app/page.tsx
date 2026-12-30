import Link from "next/link";

export default function Page() {
  return (
    <main className="home-shell">
      <section className="home-card">
        <Link className="brand" href="/" aria-label="FindBack home">
          <span className="brand-mark" aria-hidden="true">
          </span>
          <span>FindBack</span>
        </Link>
        <div className="home-copy">
          <p className="eyebrow">WELCOME TO FINDBACK.</p>
          <h1>Welcome home.</h1>
          <p>
            Find the items you have lost and reconnect with your community.
          </p>
        </div>
      </section>
    </main>
  );
}