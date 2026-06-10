import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Sidebar } from "@/components/layout";
import styles from "./layout.module.css";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "LinguaPlay",
  description: "Приложение для изучения английского языка",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${styles.html}`}>
      <body className={styles.body}>
        <div className={styles.shell}>
          <Sidebar />
          {children}
        </div>
      </body>
    </html>
  );
}
