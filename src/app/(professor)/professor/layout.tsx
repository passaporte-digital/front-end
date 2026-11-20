import type { ReactNode } from "react";
import { Suspense } from "react";

import Footer from "@/components/layout/Footer";
import SidebarProfessor from "@/components/layout/SidebarProfessor";
import { Poppins } from "next/font/google";

import styles from "./layout.module.css";
import HeaderProfessor from "@/components/layout/HeaderProfessor";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

type ProfessorLayoutProps = {
  children: ReactNode;
};

export default function ProfessorLayout({ children }: ProfessorLayoutProps) {
  return (
    <div className={`${poppins.variable} ${poppins.className} ${styles.shell}`}>
      <Suspense fallback={<div className="h-16" />}>
        <HeaderProfessor />
      </Suspense>

      <div className={styles.body}>
        <SidebarProfessor />

        <main className={styles.main}>{children}</main>
      </div>

      <Footer professor />
    </div>
  );
}
