import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

/**
 * EVO Docs 首页 — Tri-Plane Flat & 0.571 Cut
 * K 平面 hero → W 平面产品卡 → B 平面教程带
 */
export default function Home() {
  return (
    <Layout
      title="文档中心"
      description="EVO 战绩记录器与 ApexNexus 社区赛项目的文档中心">
      <main>
        {/* ===== K 平面：Hero ===== */}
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
              <p className="evo-tagline">EVO 战绩记录器 × ApexNexus 社区赛</p>
              <p className="evo-sub">
                自动记录对局战绩、RP
                走势、整局录像与高光剪辑；赛事、战队、选手、比赛与
                ELO 一体化社区赛平台。这里是两个项目的文档中心。
              </p>
              <div className="evo-ctas">
                <Link className="evo-cta evo-cta-solid" to="/docs/evo/overview">
                  EVO 程序文档
                </Link>
                <Link
                  className="evo-cta evo-cta-ghost"
                  to="/docs/apexnexus/overview">
                  ApexNexus 社区赛文档
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ===== W 平面：产品卡片 ===== */}
        <section className="evo-plane evo-plane-w">
          <div className="evo-wrap">
            <div className="evo-section-head">
              <h2>两个项目，一套文档体系</h2>
              <p>从对局记录到社区赛事运营，覆盖完整链路。</p>
            </div>
            <div className="evo-cards">
              <a className="evo-card" href="/docs/evo/overview">
                <span className="evo-card-kicker">01 · 战绩记录器</span>
                <h2>EVO 程序</h2>
                <p>
                  开源、轻量的 Apex Legends
                  战绩记录器。被动截屏记录对局，不注入、不读内存、不叠加浮层；自动读出
                  名次、击杀、伤害与 RP
                  变化，画出段位走势，支持整局录像、高光剪辑、电竞赛事多路看直播，
                  以及微信小程序派圈助手。
                </p>
                <span className="evo-card-go">进入文档 →</span>
              </a>
              <a className="evo-card" href="/docs/apexnexus/overview">
                <span className="evo-card-kicker">02 · 社区赛平台</span>
                <h2>ApexNexus</h2>
                <p>
                  EVO
                  社区赛一体化平台：赛事创建与报名模式、战队与选手名单管理、比赛积分与
                  ELO 结算、段位与传奇数据统计、数据看板与档案，以及角色权限分明的管理后台。
                </p>
                <span className="evo-card-go">进入文档 →</span>
              </a>
            </div>
          </div>
        </section>

        {/* ===== B 平面：教程带 ===== */}
        <section className="evo-plane evo-plane-b">
          <div className="evo-wrap">
            <div className="evo-band">
              <div>
                <h2>文档站教程</h2>
                <p>
                  5
                  分钟掌握这座文档站的页面构建、侧边栏配置、版本管理与多语言翻译流程。
                </p>
              </div>
              <Link className="evo-cta evo-cta-invert" to="/docs/intro">
                开始教程
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}