import type { ReactNode } from "react";
import { Poppins } from "next/font/google";
import EstruturaAluno from "./EstruturaAluno";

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
    <EstruturaAluno className={`${poppins.variable} ${poppins.className}`}>
      {children}
    </EstruturaAluno>
  );
}
