import { logoutAction } from "@/lib/auth-actions";
import { requireUser } from "@/lib/session";

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <main className="dashboard-shell">
      <section className="dashboard-card">
        <div>
          <p className="eyebrow">Private dashboard</p>
          <h1>Hi, {user.name ?? user.email}</h1>
          <p className="muted">
            Authentication is ready. This protected page is the starting point
            for partner codes and the drawing canvas.
          </p>
        </div>

        <div className="next-grid">
          <article>
            <span>01</span>
            <h2>Partner invite code</h2>
            <p>Generate a private code so one partner can connect with the other.</p>
          </article>
          <article>
            <span>02</span>
            <h2>Shared canvas</h2>
            <p>Use touch input and real-time sync for drawing together.</p>
          </article>
          <article>
            <span>03</span>
            <h2>Two-canvas mode</h2>
            <p>Optionally split the page into one canvas per partner.</p>
          </article>
        </div>

        <form action={logoutAction}>
          <button className="secondary-button" type="submit">
            Log out
          </button>
        </form>
      </section>
    </main>
  );
}
