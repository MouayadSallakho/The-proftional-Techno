"use client";

import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/motion/Reveal";
import SolutionCard from "./SolutionCard";
import styles from "./SolutionsGrid.module.css";

/**
 * SolutionsGrid — renders a responsive grid of SolutionCards from the shared
 * config. Reused by the /solutions landing (all five) and each detail page's
 * cross-navigation (the other four), so the lines look identical everywhere.
 *
 * All labels/features come from the locale (bilingual, RTL-safe). The canonical
 * "01…05" number comes from solutionsList so a solution keeps its number even
 * when shown in a filtered subset.
 */
export default function SolutionsGrid({ solutions, className = "" }) {
  const { t } = useLanguage();

  return (
    <div className={`${styles.grid} ${className}`.trim()}>
      {solutions.map((solution, index) => {
        const listItem = t.solutionsList.items.find(
          (item) => item.id === solution.id
        );
        return (
          <Reveal key={solution.id} as="div" delay={index * 0.05} y={20}>
            <SolutionCard
              solution={solution}
              number={listItem?.number || String(index + 1).padStart(2, "0")}
              title={t.header.solutionItems[solution.id]}
              features={listItem?.features || []}
              exploreLabel={t.solutionsUI.exploreCta}
              ariaLabelPrefix={t.solutionsList.ariaLabelPrefix}
            />
          </Reveal>
        );
      })}
    </div>
  );
}
