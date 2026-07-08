"use client";

import { LanguageProvider } from "@/context/LanguageContext";
import MotionProvider from "@/components/motion/MotionProvider";

export default function AppProviders({ children }) {
  return (
    <LanguageProvider>
      <MotionProvider>{children}</MotionProvider>
    </LanguageProvider>
  );
}