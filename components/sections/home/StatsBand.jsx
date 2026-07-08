"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import CountUpNumber from "@/components/statsKey/CountUpNumber";
import styles from "./StatsBand.module.css";

export default function StatsBand() {
  const { t, isArabic } = useLanguage();
  const stats = t.stats.items || [];

  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={styles.section}
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="home-stats-title"
    >
      <div className={styles.inner}>
        <div className={styles.head}>
          <span className={styles.eyebrow}>{t.stats.label}</span>
          <h2 id="home-stats-title" className={styles.title}>
            <strong>{t.stats.titleStrong}</strong>
            {t.stats.title}
          </h2>
        </div>

        <dl className={styles.grid}>
          {stats.map((item, index) => (
            <div key={index} className={styles.stat}>
              <dt className={styles.value}>
                <CountUpNumber end={item.number} start={inView} />
                <span className={styles.suffix}>{item.suffix}</span>
              </dt>
              <dd className={styles.label}>{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
