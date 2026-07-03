"use client";
import { useBudget } from "../../context/BudgetContext";
import { useMemo } from "react";
import Link from "next/link";

export default function MonthDetail() {
  const { income, fixedExpenses, transactions, debts } = useBudget();
  const currentMonthKey = "2026-05";

  const totalFixed = fixedExpenses.reduce((s, e) => s + e.belob, 0);
  
  const categories = [
    { name: "Faste Poster", budget: totalFixed, icon: "🏠", color: "bg-indigo-500", hex: "#6366f1" },
    { name: "Mad & Indkøb", budget: 4000, icon: "🍏", color: "bg-blue-500", hex: "#3b82f6" },
    { name: "Gældsafvikling", budget: 2500, icon: "📉", color: "bg-purple-500", hex: "#a855f7" },
    { name: "Fritid", budget: 1500, icon: "🍸", color: "bg-red-500", hex: "#ef4444" },
    { name: "Diverse", budget: 1000, icon: "📦", color: "bg-slate-400", hex: "#94a3b8" }
  ];

  const monthTrans = transactions.filter(t => t.monthKey === currentMonthKey);
  
  const catTotals = useMemo(() => {
    const totals: any = {};
    categories.forEach(c => totals[c.name] = c.name === "Faste Poster" ? totalFixed : 0);
    monthTrans.forEach(t => {
      if (totals[t.kategori] !== undefined) totals[t.kategori] += t.belob;
    });
    return totals;
  }, [monthTrans, totalFixed]);

  const totalBrugt = Object.values(catTotals).reduce((a: any, b: any) => a + b, 0);

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans pb-24">
      <header className="p-6 sticky top-0 bg-[#020617]/80 backdrop-blur-md border-b border-white/5 z-20 flex justify-between items-center">
         <Link href="/dashboard" className="font-black hover:text-blue-500 flex items-center gap-2 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7"/></svg>
            OVERBLIK / MAJ
         </Link>
         <p className="font-black text-blue-500">{(income - totalBrugt).toLocaleString()} kr. tilbage</p>
      </header>

      <main className="max-w-7xl mx-auto px-4 lg:px-8 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
         <section className="lg:col-span-5 bg-slate-900/40 p-10 rounded-[3rem] border border-white/5 h-fit text-center">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-10">Forbrugsmønster</h3>
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
               <div className="w-full h-full rounded-full transition-all duration-1000" style={{ background: totalBrugt > 0 ? `conic-gradient(${categories.map((c, i) => {
                  const prev = categories.slice(0, i).reduce((sum, curr) => sum + ((catTotals[curr.name] || 0) / totalBrugt) * 100, 0);
                  const current = ((catTotals[c.name] || 0) / totalBrugt) * 100;
                  return `${c.hex} ${prev}% ${prev + current}%`;
               }).join(", ")})` : '#1e293b' }}></div>
               <div className="absolute inset-12 bg-[#020617] rounded-full flex flex-col items-center justify-center">
                  <span className="text-4xl font-black">{totalBrugt.toLocaleString()}</span>
                  <span className="text-[10px] font-bold text-slate-500 uppercase mt-1">Total Brugt</span>
               </div>
            </div>
         </section>

         <section className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {categories.map(c => (
                  <div key={c.name} className="bg-slate-900/60 p-6 rounded-[2rem] border border-white/5">
                     <div className="flex justify-between items-center mb-4">
                        <span className="text-3xl">{c.icon}</span>
                        <div className="text-right">
                           <p className="text-xl font-black">{(catTotals[c.name] || 0).toLocaleString()} kr.</p>
                           <p className="text-[10px] font-bold text-slate-500 uppercase">Mål: {c.budget}</p>
                        </div>
                     </div>
                     <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className={`h-full ${c.color} transition-all duration-1000`} style={{ width: `${Math.min(((catTotals[c.name] || 0)/c.budget)*100, 100)}%` }}></div>
                     </div>
                  </div>
               ))}
            </div>

            <div className="bg-slate-900/40 rounded-[2.5rem] border border-white/5 overflow-hidden">
               <h3 className="p-6 font-black border-b border-white/5">Historik (Maj)</h3>
               <div className="divide-y divide-white/5">
                  {monthTrans.map(t => (
                    <div key={t.id} className="p-6 flex justify-between items-center hover:bg-white/5 transition-colors">
                       <div>
                          <p className="font-bold text-slate-200">{t.note}</p>
                          <p className="text-[10px] font-bold text-slate-500 uppercase">{new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {t.kategori}</p>
                       </div>
                       <span className="font-black text-slate-300">-{t.belob.toLocaleString()} kr.</span>
                    </div>
                  ))}
               </div>
            </div>
         </section>
      </main>
    </div>
  );
}