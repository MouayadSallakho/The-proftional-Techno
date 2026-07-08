"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import {
  CONTACT,
  telHref,
  mailtoHref,
  whatsappHref,
  mapsSearchHref,
} from "@/lib/nav";
import styles from "./ContactView.module.css";

/**
 * ContactView — the redesigned /contact content (client island).
 *
 * Premium dark, brand-accent, reduced-motion-safe. Every contact action is
 * REAL and safe — mailto:/tel:/WhatsApp/maps deep links from lib/nav; there is
 * NO backend and NO fake form. The inquiry composer is a non-submitting
 * "message builder": it reflects the typed fields into a mailto: (subject+body)
 * and a WhatsApp text link, and clearly states nothing is submitted to a server.
 *
 * The (site) layout owns <header>/<main>/<footer>, so this renders sections
 * only (no duplicate chrome, no nested main). Dark canvas + brand accent via
 * data-theme / data-dark-canvas (tokens.css).
 */
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true" className="rtlFlip">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <path d="M6.5 4h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <path d="M4 20l1.4-4.1A8 8 0 1 1 8.5 19L4 20Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5m-4.7-6.6c.2 1 .9 1.6 1.6 1.8M15 12.9c-.2.7-.8 1.4-1.8 1.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <path d="M12 21s6.5-5.2 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.8 12 21 12 21Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="10.3" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function ContactView() {
  const { t, isArabic } = useLanguage();
  const page = t.contactPage;
  const ui = page.ui;
  const form = t.contactSection.form;
  const offices = t.contactSection.offices;

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Build a plain-text body from the typed fields (localized labels). Empty
  // fields are omitted so the prepared draft stays clean. Nothing is submitted.
  const lines = [];
  if (name) lines.push(`${form.fullName}: ${name}`);
  if (company) lines.push(`${form.companyName}: ${company}`);
  if (email) lines.push(`${form.emailAddress}: ${email}`);
  if (message) lines.push("", message);
  const body = lines.join("\n");

  const emailAction = mailtoHref(CONTACT.email, ui.subject, body || undefined);
  const whatsappAction = whatsappHref(body || ui.subject);

  const methods = [
    { key: "email", title: ui.methods.emailTitle, value: CONTACT.email, href: mailtoHref(CONTACT.email), icon: <EmailIcon /> },
    { key: "phone", title: ui.methods.phoneTitle, value: CONTACT.phoneDisplay, href: telHref(), icon: <PhoneIcon />, ltr: true },
    { key: "whatsapp", title: ui.methods.whatsappTitle, value: ui.methods.whatsappValue, href: whatsappHref(), icon: <WhatsAppIcon />, newTab: true },
    { key: "location", title: ui.methods.locationTitle, value: ui.methods.locationValue, href: mapsSearchHref(), icon: <PinIcon />, newTab: true },
  ];

  const exploreLinks = [
    { href: "/solutions", label: t.header.links.solutions },
    { href: "/about-us", label: t.header.links.about },
    { href: "/projects", label: t.header.links.projects },
  ];

  return (
    <div
      className={styles.page}
      data-theme="dark"
      data-dark-canvas
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* ---------- Hero ---------- */}
      <section className={styles.hero} aria-labelledby="contact-title">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            {page.hero.tag}
          </span>
          <h1 id="contact-title" className={styles.title}>
            {page.hero.title}
          </h1>
          <p className={styles.subtitle}>{page.hero.subtitle}</p>
          <div className={styles.heroActions}>
            <Button href={whatsappHref()} variant="primary" size="lg">
              {ui.methods.whatsappTitle}
            </Button>
            <Button href={mailtoHref(CONTACT.email)} variant="secondary" size="lg">
              {CONTACT.email}
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- Direct contact methods ---------- */}
      <section className={styles.band} aria-labelledby="methods-title">
        <div className={styles.sectionInner}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            {ui.directLabel}
          </span>
          <h2 id="methods-title" className={styles.sectionTitle}>
            {ui.directTitle}
          </h2>
          <div className={styles.methodsGrid}>
            {methods.map((method, index) => (
              <Reveal key={method.key} as="div" delay={index * 0.05} y={16}>
                <a
                  href={method.href}
                  className={styles.methodCard}
                  {...(method.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className={styles.methodIcon} aria-hidden="true">
                    {method.icon}
                  </span>
                  <span className={styles.methodBody}>
                    <span className={styles.methodTitle}>{method.title}</span>
                    <span className={styles.methodValue} {...(method.ltr ? { dir: "ltr" } : {})}>
                      {method.value}
                    </span>
                  </span>
                  <span className={styles.methodArrow} aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Regional offices ---------- */}
      <section className={styles.band} aria-labelledby="offices-title">
        <div className={styles.sectionInner}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            {ui.officesLabel}
          </span>
          <h2 id="offices-title" className={styles.sectionTitle}>
            {ui.officesTitle}
          </h2>
          <div className={styles.officesGrid}>
            {offices.map((office, index) => (
              <Reveal key={office.title} as="article" className={styles.officeCard} delay={index * 0.05} y={16}>
                <h3 className={styles.officeTitle}>{office.title}</h3>
                <p className={styles.officeAddress}>{office.address}</p>
                <div className={styles.officeLinks}>
                  <a href={telHref(office.phoneRaw)} className={styles.officeLink} dir="ltr">
                    {office.phone}
                  </a>
                  <a href={mailtoHref(office.email)} className={styles.officeLink}>
                    {office.email}
                  </a>
                  <a
                    href={mapsSearchHref(office.address)}
                    className={styles.officeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {ui.methods.viewMap}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Inquiry composer (no backend, no fake submit) ---------- */}
      <section className={styles.composerSection} aria-labelledby="composer-title">
        <div className={styles.composerInner}>
          <div className={styles.composerCopy}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              {ui.composerLabel}
            </span>
            <h2 id="composer-title" className={styles.sectionTitle}>
              {ui.composerTitle}
            </h2>
            <p className={styles.composerNote}>{ui.composerNote}</p>
          </div>

          <div className={styles.composerForm} role="group" aria-labelledby="composer-title">
            <div className={styles.field}>
              <label htmlFor="cf-name" className={styles.label}>
                {form.fullName}
              </label>
              <input
                id="cf-name"
                className={styles.input}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={form.placeholders.fullName}
                autoComplete="name"
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="cf-company" className={styles.label}>
                {form.companyName}
              </label>
              <input
                id="cf-company"
                className={styles.input}
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                placeholder={form.placeholders.company}
                autoComplete="organization"
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="cf-email" className={styles.label}>
                {form.emailAddress}
              </label>
              <input
                id="cf-email"
                type="email"
                className={styles.input}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={form.placeholders.email}
                autoComplete="email"
                dir="ltr"
              />
            </div>
            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label htmlFor="cf-message" className={styles.label}>
                {form.message}
              </label>
              <textarea
                id="cf-message"
                className={styles.textarea}
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={form.placeholders.message}
              />
            </div>

            <div className={styles.composerActions}>
              <Button href={emailAction} variant="primary" size="lg" iconEnd={<ArrowIcon />}>
                {ui.openEmail}
              </Button>
              <Button href={whatsappAction} variant="secondary" size="lg">
                {ui.sendWhatsapp}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Keep exploring (internal links) ---------- */}
      <section className={styles.explore} aria-labelledby="explore-title">
        <div className={styles.sectionInner}>
          <h2 id="explore-title" className={styles.exploreTitle}>
            {ui.exploreLabel}
          </h2>
          <nav className={styles.exploreLinks} aria-label={ui.exploreLabel}>
            {exploreLinks.map((link) => (
              <Link key={link.href} href={link.href} className={styles.exploreLink}>
                {link.label}
                <ArrowIcon />
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </div>
  );
}
