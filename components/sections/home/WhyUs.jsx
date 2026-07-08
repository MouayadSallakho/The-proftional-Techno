"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import styles from "./WhyUs.module.css";

export default function WhyUs() {
  const { t, isArabic } = useLanguage();
  const items = t.credibility.items || [];

  return (
    <section
      className={styles.section}
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="home-why-title"
    >
      <div className={styles.inner}>
        <SectionHeader
          id="home-why-title"
          eyebrow={t.credibility.label}
          title={t.credibility.title}
        />

        <div className={styles.grid}>
          {items.map((item, index) => (
            <Reveal key={item.id} as="article" className={styles.card} delay={index * 0.05} y={18}>
              <span className={styles.iconTile}>
                <Image
                  src={item.image}
                  alt=""
                  width={32}
                  height={32}
                  className={styles.icon}
                  sizes="32px"
                />
              </span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardText}>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
