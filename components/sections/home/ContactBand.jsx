"use client";

import { useLanguage } from "@/context/LanguageContext";
import Button from "@/components/ui/Button";
import { mailtoHref, whatsappHref, CONTACT } from "@/lib/nav";
import styles from "./ContactBand.module.css";

/**
 * ContactBand — home's closing CTA. No form here (the full form lives on
 * /contact). Actions are safe and real: internal link + WhatsApp + mailto.
 */
export default function ContactBand() {
  const { t, isArabic } = useLanguage();

  return (
    <section
      className={styles.section}
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="home-contact-title"
    >
      <div className={styles.inner}>
        <div className={styles.grid} aria-hidden="true" />
        <div className={styles.content}>
          <span className={styles.eyebrow}>{t.contactSection.label}</span>
          <h2 id="home-contact-title" className={styles.title}>
            {t.contactSection.title}
          </h2>
          <p className={styles.subtitle}>{t.contactSection.subtitle}</p>

          <div className={styles.actions}>
            <Button href="/contact" variant="primary" size="lg" iconEnd={<ArrowIcon />}>
              {t.hero.contactCta}
            </Button>
            <Button href={whatsappHref()} variant="secondary" size="lg">
              WhatsApp
            </Button>
            <Button href={mailtoHref(CONTACT.email)} variant="link">
              {CONTACT.email}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true" className="rtlFlip">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
