"use client";

import { useEffect, useRef, useState } from "react";
import Styles from "./statsKey.module.css";
import CountUpNumber from "./CountUpNumber";
import { useLanguage } from "@/context/LanguageContext";

export default function StatsKey() {
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);
  const { t, isArabic } = useLanguage();

  const stats = t.stats.items;

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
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
      className={Styles.statsKey}
      ref={sectionRef}
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="stats-section-title"
    >
      <div className="container">
        <div className={Styles.text}>
          <div className={Styles.heading}>
            <span className={Styles.line}></span>
            <p>{t.stats.label}</p>
          </div>

          <h2 id="stats-section-title" className={Styles.description}>
            <strong>{t.stats.titleStrong}</strong>
            {t.stats.title}
          </h2>
        </div>

        <div className={Styles.statsGrid}>
          {stats.map((item, index) => (
            <div key={index} className={Styles.statItem}>
              <h3>
                <CountUpNumber end={item.number} start={startCount} />
                {item.suffix}
              </h3>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
