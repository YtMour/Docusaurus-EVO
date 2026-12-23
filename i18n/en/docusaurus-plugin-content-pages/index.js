import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

/**
 * EVO Docs home page — English locale override.
 * Mirrors src/pages/index.js (zh default); styles are global (custom.css).
 * Links carry the /en/ prefix because this file only renders in the en tree.
 */
export default function Home() {
  return (
    <Layout
      description="Documentation hub for EVO Tracker and the EVO CUP community">
      <main>
        {/* ===== K plane: Hero ===== */}
        <section className="evo-plane evo-plane-k">
          <div className="evo-wrap">
            <div className="evo-hero">
              <img
                className="evo-hero-mark"
                src="/img/evo-logo.svg"
                alt="EVO"
                width="104"
                height="104"
              />
              <h1 className="evo-brand">EVO DOCS</h1>
              <p className="evo-tagline">EVO Tracker × EVO CUP Community</p>
              <p className="evo-sub">
                Automatic match stats, RP
                progression, full-match replays and highlight clips; tournaments,
                teams, players, matches and ELO — an all-in-one community
                tournament platform. This is the documentation hub for both
                projects.
              </p>
              <div className="evo-ctas">
                <Link
                  className="evo-cta evo-cta-solid"
                  to="/en/docs/evo/overview">
                  EVO Program Docs
                </Link>
                <Link
                  className="evo-cta evo-cta-ghost"
                  to="/en/docs/evo-cup/overview">
                  EVO CUP Community Docs
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ===== W plane: product cards ===== */}
        <section className="evo-plane evo-plane-w">
          <div className="evo-wrap">
            <div className="evo-section-head">
              <h2>Two projects, one docs system</h2>
              <p>
                From match recording to community tournament operations,
                covering the full pipeline.
              </p>
            </div>
            <div className="evo-cards">
              <a className="evo-card" href="/en/docs/evo/overview">
                <span className="evo-card-kicker">01 · Match Tracker</span>
                <h2>EVO Program</h2>
                <p>
                  Open-source, lightweight Apex Legends match
                  tracker. Passive screen-capture recording — no injection, no
                  memory reads, no overlay; extracts placement, kills, damage
                  and RP changes automatically, charts rank progression, and
                  supports full-match replays, highlight clips, multi-stream
                  esports spectating and a WeChat Mini Program squad assistant.
                </p>
                <span className="evo-card-go">Browse docs →</span>
              </a>
              <a className="evo-card" href="/en/docs/evo-cup/overview">
                <span className="evo-card-kicker">02 · Community Platform</span>
                <h2>EVO CUP Community</h2>
                <p>
                  All-in-one community tournament platform:
                  signup modes, roster management, match points and ELO
                  settlement, rank and legend statistics, dashboards and player
                  dossiers.
                </p>
                <span className="evo-card-go">Browse docs →</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}