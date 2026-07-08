"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import Button from "@/components/ui/Button";
import {
  FOOTER_LINKS,
  SOCIAL_LINKS,
  CONTACT,
  telHref,
  mailtoHref,
  whatsappHref,
  mapsSearchHref,
} from "@/lib/nav";
import styles from "./SiteFooter.module.css";

const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6020.753773799345!2d36.299592699999984!3d33.51243949999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1518e72c221428d5%3A0xa9bfc9b0fc1afed3!2z2LTYsdmD2Kkg2KfZhNi52YLYp9iv!5e1!3m2!1sar!2s!4v1775901709374!5m2!1sar!2s";

/**
 * SiteFooter — one dark, config-driven footer.
 *
 * The previous newsletter form was a no-op (preventDefault only, no backend).
 * Per the approved plan (R4), it is replaced with real, safe actions — a
 * mailto: and a WhatsApp deep link — so nothing pretends to submit. Social
 * links come from verified URLs only (the dead "/" link is gone) and open in a
 * new tab with rel="noopener noreferrer" (handled by Button/anchor).
 */
export default function SiteFooter() {
  const { t, isArabic } = useLanguage();

  return (
    <footer className={styles.footer} data-theme="dark" dir={isArabic ? "rtl" : "ltr"}>
      <div className={styles.inner}>
        <div className={styles.topTag}>
          <span className={styles.dot} aria-hidden="true" />
          <span>{t.footer.tag}</span>
        </div>

        <div className={styles.grid}>
          {/* Get in touch (was the no-op newsletter) */}
          <section className={styles.getInTouch} aria-labelledby="footer-cta-title">
            <h2 id="footer-cta-title" className={styles.ctaTitle}>
              {t.footer.newsletterTitle}
            </h2>
            <p className={styles.ctaText}>{t.footer.newsletterDescription}</p>

            <div className={styles.ctaActions}>
              <Button
                href={mailtoHref(CONTACT.email)}
                variant="primary"
                size="sm"
                iconEnd={<ArrowIcon />}
              >
                {CONTACT.email}
              </Button>
              <Button href={whatsappHref()} variant="secondary" size="sm">
                WhatsApp
              </Button>
            </div>

            <div className={styles.mapWrapper}>
              <iframe
                src={MAP_EMBED_SRC}
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={t.footer.mapAlt}
                className={styles.mapFrame}
              />
            </div>
          </section>

          {/* Quick links */}
          <nav className={styles.linkGroup} aria-label={t.footer.groups.quickLinks}>
            <h3 className={styles.groupTitle}>{t.footer.groups.quickLinks}</h3>
            <ul className={styles.linkList}>
              {FOOTER_LINKS.map((link) => (
                <li key={link.key}>
                  <Link href={link.href} className={styles.link}>
                    {t.footer.links[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Follow us */}
          <nav className={styles.linkGroup} aria-label={t.footer.groups.followUs}>
            <h3 className={styles.groupTitle}>{t.footer.groups.followUs}</h3>
            <ul className={styles.linkList}>
              {SOCIAL_LINKS.map((social) => (
                <li key={social.key}>
                  <a
                    href={social.href}
                    className={styles.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.footer.social[social.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <address className={styles.linkGroup}>
            <h3 className={styles.groupTitle}>{t.footer.groups.contactUs}</h3>
            <ul className={styles.linkList}>
              <li>
                <a
                  href={mapsSearchHref()}
                  className={styles.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.footer.contact.address}
                </a>
              </li>
              <li>
                <a href={telHref(CONTACT.phone)} className={styles.link} dir="ltr">
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={mailtoHref(CONTACT.email)} className={styles.link}>
                  {t.footer.contact.email}
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div className={styles.bottom}>
          <div className={styles.brandRow}>
            <Image
              src="/images/MMainLogo.png"
              alt={t.header.logoAlt}
              width={181}
              height={40}
              className={styles.footerLogo}
              sizes="181px"
            />
          </div>
          <p className={styles.copyright}>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true" className="rtlFlip">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
