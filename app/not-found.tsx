import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found site-container" aria-labelledby="not-found-title">
      <div>
        <p className="eyebrow">404</p>
        <h1 id="not-found-title" className="display-lg" style={{ maxWidth: "12ch", marginTop: "1rem" }}>
          Page not found.
        </h1>
        <p className="lede" style={{ marginTop: "1.25rem" }}>
          The chapter you requested is not in this fictional portfolio.
        </p>
        <p style={{ marginTop: "2rem" }}>
          <Link href="/" className="btn">Return home</Link>
        </p>
      </div>
    </section>
  );
}
