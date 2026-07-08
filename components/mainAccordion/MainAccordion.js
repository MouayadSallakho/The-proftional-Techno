"use client";

import { useMemo, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { useLanguage } from "@/context/LanguageContext";

import "swiper/css";
import "swiper/css/pagination";

import styles from "./MainAccordion.module.css";

const variantClassMap = {
  strato: "variantStrato",
  cyber: "variantCyber",
  graphic: "variantGraphic",
  smart: "variantSmart",
  power: "variantPower",
};

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        d="M12 2c.5 4.6 1.4 8.9 10 10-8.6 1.1-9.5 5.4-10 10-.5-4.6-1.4-8.9-10-10 8.6-1.1 9.5-5.4 10-10Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M7.5 12.4 10.6 15.5 16.6 8.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <path
        d="M15 6L9 12L15 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <path
        d="M9 6L15 12L9 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CapabilityCard({ card, index, styles }) {
  return (
    <div
      className={`${styles.capCard} ${index === 0 ? styles.capCardFeatured : ""}`}
    >
      <div className={styles.capTop}>
        <span className={styles.capNumber}>{card.number}</span>
        <span className={styles.capLine}></span>
      </div>

      <div className={styles.capBody}>
        <h4>{card.title}</h4>
        <p>{card.text}</p>
      </div>
    </div>
  );
}

export default function MainAccordion({
  variant = "strato",
  source = "mainAccordion",
}) {
  const { t, isArabic } = useLanguage();
  const data = t[source];
  const items = data.items;

  const [activeTab, setActiveTab] = useState(items[0]?.id || "");

  const activeIndex = useMemo(() => {
    const index = items.findIndex((item) => item.id === activeTab);
    return index === -1 ? 0 : index;
  }, [activeTab, items]);

  const active = items[activeIndex];

  const goToIndex = (index) => {
    const safe = Math.max(0, Math.min(index, items.length - 1));
    setActiveTab(items[safe].id);
  };

  if (!active) return null;

  return (
    <section
      className={`${styles.section} ${
        styles[variantClassMap[variant] || "variantStrato"]
      }`}
      data-solution={variant}
      data-theme="dark"
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="deliver-title"
    >
      <div className="container">
        <div className={styles.headingBlock}>
          <span className={styles.line}></span>
          <p>{data.label}</p>
        </div>

        <h2 id="deliver-title" className={styles.sectionTitle}>
          {data.title}
        </h2>

        {/* desktop tabs */}
        <div className={styles.tabs} role="tablist">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeTab === item.id}
              className={`${styles.tab} ${
                activeTab === item.id ? styles.tabActive : ""
              }`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* mobile tabs control */}
        <div className={styles.mobileTabs}>
          <div className={styles.mobileTabsRow}>
            <button
              type="button"
              className={styles.mobileNavBtn}
              onClick={() => goToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label={data.ui.previousSolution}
            >
              {isArabic ? <ArrowRightIcon /> : <ArrowLeftIcon />}
            </button>

            <span className={styles.mobileCurrent}>{active.label}</span>

            <button
              type="button"
              className={styles.mobileNavBtn}
              onClick={() => goToIndex(activeIndex + 1)}
              disabled={activeIndex === items.length - 1}
              aria-label={data.ui.nextSolution}
            >
              {isArabic ? <ArrowLeftIcon /> : <ArrowRightIcon />}
            </button>
          </div>

          <div className={styles.mobileDots}>
            {items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.mobileDot} ${
                  index === activeIndex ? styles.mobileDotActive : ""
                }`}
                onClick={() => goToIndex(index)}
                aria-label={`${data.ui.goTo} ${item.label}`}
              ></button>
            ))}
          </div>
        </div>

        {/* active content */}
        <div key={active.id} className={styles.content}>
          <h3 className={styles.contentHeading}>
            <span className={styles.starIcon}>
              <StarIcon />
            </span>
            {active.heading}
          </h3>

          {/* workflow */}
          <p className={styles.blockTitle}>{data.workflowTitle}</p>
          <div className={styles.workflowList}>
            {active.workflow.map((step, index) => (
              <div className={styles.wfItem} key={index}>
                <span className={styles.wfCheck}>
                  <CheckIcon />
                </span>
                <div className={styles.wfText}>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </div>
              </div>
            ))}
          </div>

          {/* capabilities */}
          <p className={styles.blockTitle}>{data.capabilitiesTitle}</p>

          <div className={styles.capsDesktop}>
            <div className="row g-4">
              {active.capabilities.map((card, index) => (
                <div className="col-lg-4 col-md-6" key={index}>
                  <CapabilityCard card={card} index={index} styles={styles} />
                </div>
              ))}
            </div>
          </div>

          <div className={styles.capsMobile}>
            <Swiper
              key={isArabic ? "rtl" : "ltr"}
              modules={[Pagination]}
              slidesPerView={1.08}
              spaceBetween={16}
              pagination={{ clickable: true }}
              dir={isArabic ? "rtl" : "ltr"}
              breakpoints={{
                576: { slidesPerView: 1.4, spaceBetween: 18 },
                768: { slidesPerView: 2.1, spaceBetween: 20 },
              }}
              className={styles.capsSwiper}
            >
              {active.capabilities.map((card, index) => (
                <SwiperSlide key={index}>
                  <CapabilityCard card={card} index={index} styles={styles} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* optional extra block */}
          {active.extra && (
            <div className={styles.extraBlock}>
              <p className={styles.blockTitle}>{active.extra.title}</p>
              <blockquote className={styles.extraQuote}>
                <span className={styles.quoteDot} aria-hidden="true"></span>
                {active.extra.quote}
              </blockquote>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
