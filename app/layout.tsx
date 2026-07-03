import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BudgetProvider } from "./context/BudgetContext"; // Tjek denne sti!

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DinBudgetCoach",
  description: "Tag styringen over din økonomi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="da">
      <body className={inter.className}>
        {/* Det er her magien sker – alt indeni her kan bruge useBudget */}
        <BudgetProvider>
          {children}
        </BudgetProvider>
      </body>
    </html>
  );
}