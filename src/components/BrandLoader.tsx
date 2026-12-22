import Image from "next/image";
import styles from "./BrandLoader.module.css";

// Run before the first paint. The intro stays hidden if scripts are disabled.
const playOnce = `(function() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try {
    if (performance.getEntriesByType('navigation')[0]?.type !== 'reload' && sessionStorage.getItem('tagveda-intro')) return;
    sessionStorage.setItem('tagveda-intro','seen');
  } catch { /* Private browsing can disable session storage. */ }
  document.getElementById('tagveda-intro')?.setAttribute('data-playing','');
})();`;

export function BrandLoader({ intro = false }: { intro?: boolean }) {
  return (
    <>
      <div
        id={intro ? "tagveda-intro" : undefined}
        className={intro ? styles.intro : styles.loading}
        suppressHydrationWarning={intro}
        aria-hidden={intro || undefined}
        role={intro ? undefined : "status"}
      >
        <div className={styles.scene}>
          <div className={styles.orbit} />
          <div className={styles.coin}>
            {Array.from({ length: 10 }, (_, i) => (
              <i
                key={i}
                style={{ transform: "translateZ(" + (-i - 1) + "px)" }}
              />
            ))}
            <div className={styles.face}>
              <Image
                src="/mark.webp"
                alt=""
                width={122}
                height={122}
                priority
                unoptimized
              />
            </div>
          </div>
        </div>
        <div className={styles.name}>
          Tagveda
        </div>
        {!intro && <span className="sr-only">Loading page</span>}
      </div>
      {intro && <script dangerouslySetInnerHTML={{ __html: playOnce }} />}
    </>
  );
}
