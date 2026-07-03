"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';

export type Transaction = { id: number; kategori: string; belob: number; note: string; timestamp: number; monthKey: string };
type Asset = { id: number; navn: string; belob: number; type: 'Aktier' | 'Opsparing' };
type Debt = { id: number; navn: string; total: number; afdraget: number };

interface BudgetContextType {
  income: number;
  fixedExpenses: { id: number; navn: string; belob: number }[];
  transactions: Transaction[];
  assets: Asset[];
  debts: Debt[];
  addTransaction: (t: Omit<Transaction, 'id' | 'timestamp'>) => void;
  getTotalsForMonth: (monthKey: string) => { brugt: number; tilbage: number };
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export function BudgetProvider({ children }: { children: React.ReactNode }) {
  const [income] = useState(22500);
  const [fixedExpenses] = useState([
    { id: 1, navn: "Bolig", belob: 2500 },
    { id: 2, navn: "Abonnementer", belob: 500 }
  ]);
  const [assets] = useState<Asset[]>([
    { id: 1, navn: "S&P 500 ETF", belob: 45000, type: 'Aktier' },
    { id: 2, navn: "Tech ETF", belob: 28000, type: 'Aktier' }
  ]);
  const [debts, setDebts] = useState<Debt[]>([
    { id: 1, navn: "Studielån", total: 145000, afdraget: 12500 }
  ]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("pro_transactions");
    if (saved) setTransactions(JSON.parse(saved));
  }, []);

  const addTransaction = (t: any) => {
    const newT = { ...t, id: Date.now(), timestamp: Date.now() };
    const updated = [newT, ...transactions];
    setTransactions(updated);
    localStorage.setItem("pro_transactions", JSON.stringify(updated));

    if (t.kategori === "Gældsafvikling") {
      setDebts(prev => prev.map(d => ({ ...d, afdraget: d.afdraget + t.belob })));
    }
  };

  const getTotalsForMonth = (monthKey: string) => {
    const fixedTotal = fixedExpenses.reduce((s, e) => s + e.belob, 0);
    const variableTotal = transactions
      .filter(t => t.monthKey === monthKey)
      .reduce((s, t) => s + t.belob, 0);
    const brugt = fixedTotal + variableTotal;
    return { brugt, tilbage: income - brugt };
  };

  return (
    <BudgetContext.Provider value={{ income, fixedExpenses, transactions, assets, debts, addTransaction, getTotalsForMonth }}>
      {children}
    </BudgetContext.Provider>
  );
}

export const useBudget = () => {
  const context = useContext(BudgetContext);
  if (!context) throw new Error("useBudget skal bruges inde i en BudgetProvider");
  return context;
};