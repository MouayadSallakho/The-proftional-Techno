"use client";

import { useCallback, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Button from "@/components/ui/Button";
import { mailtoHref } from "@/lib/nav";
import styles from "./FaqSection.module.css";

export default function FaqSection() {
  const { t, isArabic } = useLanguage();
  const items = t.questions.items || [];
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  const toggle = useCallback((id) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <section
      className={styles.section}
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="home-faq-title"
    >
      <div className={styles.inner}>
        <div className={styles.intro}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            {t.questions.label}
          </span>
          <h2 id="home-faq-title" className={styles.title}>
            {t.questions.titleLine1}
            <br />
            {t.questions.titleLine2}
          </h2>
          <p className={styles.desc}>{t.questions.description}</p>
          <Button
            href={mailtoHref(undefined, t.questions.titleLine1)}
            variant="secondary"
            iconEnd={<MailIcon />}
          >
            {t.questions.cta}
          </Button>
        </div>

        <div className={styles.list}>
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}>
                <h3 className={styles.itemHeading}>
                  <button
                    id={buttonId}
                    type="button"
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                  >
                    <span>{item.question}</span>
                    <span className={styles.plus} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`${styles.panel} ${isOpen ? styles.panelOpen : ""}`}
                >
                  <div className={styles.panelInner}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
