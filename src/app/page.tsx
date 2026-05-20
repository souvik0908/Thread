import Link from "next/link";

import { getCurrentUser } from "@/lib/session";

export default async function Home() {
  const user = await getCurrentUser();

  return (
    <main className="shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Couple Canvas</p>
          <h1>A private web space for two people.</h1>
          <p>
            This first slice sets up secure email/password accounts. The next
            pieces can add partner invite codes and real-time drawing canvases.
          </p>
          <div className="button-row">
            {user ? (
              <Link className="primary-button" href="/dashboard">
                Go to dashboard
              </Link>
            ) : (
              <>
                <Link className="primary-button" href="/signup">
                  Create account
                </Link>
                <Link className="secondary-button" href="/login">
                  Log in
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="preview-card" aria-label="Planned drawing preview">
          <div className="preview-toolbar">
            <span />
            <span />
            <span />
          </div>
          <div className="preview-canvas">
            <div className="stroke stroke-one" />
            <div className="stroke stroke-two" />
            <div className="stroke stroke-three" />
          </div>
          <p>Coming next: partner pairing and shared finger drawing.</p>
        </div>
      </section>
    </main>
  );
}
