import type { ReactNode } from "react";
import { Suspense } from "react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SidebarProfessor from "@/components/layout/SidebarProfessor";

import styles from "./layout.module.css";

type ProfessorLayoutProps = {
  children: ReactNode;
};

export default function ProfessorLayout({ children }: ProfessorLayoutProps) {
  return (
    <div className={styles.shell}>
      <Suspense fallback={<div className="h-16" />}>
        <Header professor />
      </Suspense>

      <div className={styles.body}>
        <SidebarProfessor />

        <main className={styles.main}>{children}</main>
      </div>

      <Footer professor />
    </div>
  );
}
