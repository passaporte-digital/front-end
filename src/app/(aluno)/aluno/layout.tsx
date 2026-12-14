import type { ReactNode } from "react";
import { Suspense } from "react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Sidebar from "@/components/layout/Sidebar";
import { Poppins } from "next/font/google";

import styles from "./layout.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

type AlunoLayoutProps = {
  children: ReactNode;
};

export default function AlunoLayout({
  children,
}: AlunoLayoutProps) {
  return (
    <div className={`${poppins.variable} ${poppins.className} ${styles.shell}`}>
      <Suspense fallback={<div className="h-16" />}>
        <Header />
      </Suspense>

      <div className={styles.body}>
        <Sidebar />

        <main className={styles.main}>
          {children}
        </main>
      </div>

      <Footer />
    </div>
  );
}
