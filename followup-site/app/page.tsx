const VIDEO_ID = "H3EJzZGU7zg";
const REPOSITORY_URL =
  "https://github.com/abel-works-lab/20260725_Gaslab_webapp";
const X_URL = "https://x.com/keitaro_aigc";
const NOTE_URL = "https://note.com/keitaro_aigc";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="page-shell hero__inner">
          <p className="eyebrow">GAS LAB SEMINAR FOLLOW-UP</p>
          <p className="event-date">2026.07.25</p>
          <h1>
            ご参加いただき、
            <br />
            ありがとうございました。
          </h1>
          <p className="hero__lead">
            政府統計×AIで地域を可視化！
            <br className="mobile-break" />
            e-Stat医療データ分析Webアプリ
          </p>
          <p className="hero__message">
            セミナーの振り返りにご活用いただけるアーカイブ動画と、
            当日ご紹介したWebアプリのリポジトリをご用意しました。
          </p>
          <a className="primary-button" href="#archive">
            アーカイブ動画を見る
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="section" id="archive">
        <div className="page-shell">
          <div className="section-heading">
            <p className="section-number">01</p>
            <div>
              <p className="section-kicker">SEMINAR ARCHIVE</p>
              <h2>セミナー動画</h2>
            </div>
          </div>

          <div className="video-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
              title="政府統計×AIで地域を可視化！e-Stat医療データ分析Webアプリ セミナー動画"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <p className="video-note">
            ※ この動画は限定公開です。参加者ご本人の復習用としてご視聴ください。
          </p>
        </div>
      </section>

      <section className="section section--soft">
        <div className="page-shell">
          <div className="section-heading">
            <p className="section-number">02</p>
            <div>
              <p className="section-kicker">SOURCE CODE</p>
              <h2>GitHubリポジトリ</h2>
            </div>
          </div>

          <div className="repository-card">
            <div className="repository-card__copy">
              <p className="repository-label">SEMINAR PROJECT</p>
              <h3>e-Stat医療データ分析＋PPTX自動生成アプリ</h3>
              <p>
                政府統計データの可視化、AIによるインサイト生成、
                PowerPointレポートの自動出力までを体験できるプロジェクトです。
              </p>
            </div>
            <a
              className="repository-button"
              href={REPOSITORY_URL}
              target="_blank"
              rel="noreferrer"
            >
              GitHubで見る
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section social-section">
        <div className="page-shell">
          <div className="section-heading">
            <p className="section-number">03</p>
            <div>
              <p className="section-kicker">KEEP LEARNING</p>
              <h2>今後のAI活用情報はこちら</h2>
            </div>
          </div>

          <p className="social-intro">
            けいたろうのX・noteでは、生成AIの最新ニュースから、
            実務でそのまま使える活用ノウハウまで発信しています。
            セミナー後の継続学習に、ぜひご活用ください。
          </p>

          <div className="social-grid">
            <article className="social-card social-card--x">
              <p className="social-card__label">X / DAILY UPDATES</p>
              <h3>最新のAI情報を、タイムリーに。</h3>
              <p>
                新しいAIツール、活用事例、セミナー情報を日々お届けしています。
              </p>
              <a href={X_URL} target="_blank" rel="noreferrer">
                Xをフォローする
                <span aria-hidden="true">↗</span>
              </a>
            </article>

            <article className="social-card social-card--note">
              <p className="social-card__label">NOTE / PRACTICAL KNOWLEDGE</p>
              <h3>実務に活かすための、深い学びを。</h3>
              <p>
                AI活用の考え方や具体的な実践方法を、読みやすい記事でまとめています。
              </p>
              <a href={NOTE_URL} target="_blank" rel="noreferrer">
                noteの記事を読む
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="page-shell closing__inner">
          <p className="closing__mark" aria-hidden="true">
            THANK YOU
          </p>
          <h2>学びを、次の実践へ。</h2>
          <p>
            今回のセミナーが、政府統計とAIを活用した
            <br className="desktop-break" />
            新しい地域分析の一歩になれば幸いです。
          </p>
        </div>
      </section>

      <footer>
        <div className="page-shell footer__inner">
          <p className="footer__brand">AIを、現場で使える形に。</p>
          <p className="footer__copyright">
            © 2026 GAS LAB. All Rights Reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
