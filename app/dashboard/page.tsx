"use client";
import { useBudget } from "../context/BudgetContext";
import { useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  const { income, assets, debts, getTotalsForMonth, addTransaction } = useBudget();
  const [showModal, setShowModal] = useState(false);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [cat, setCat] = useState("");

  const currentMonthKey = "2026-05"; // Kan gøres dynamisk med new Date()
  const { brugt, tilbage } = getTotalsForMonth(currentMonthKey);
  
  const totalAssets = assets.reduce((s, a) => s + a.belob, 0);
  const totalDebt = debts.reduce((s, d) => s + (d.total - d.afdraget), 0);
  const netWorth = totalAssets - totalDebt;

  const handleQuickAdd = () => {
    if (!amount || !cat) return;
    addTransaction({ kategori: cat, belob: Number(amount), note, monthKey: currentMonthKey });
    setShowModal(false); setAmount(""); setNote("");
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans pb-24">
      <header className="p-6 sticky top-0 bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 z-30 flex justify-between items-center">
        <h1 className="text-xl font-black tracking-tighter text-blue-500 italic">DINBUDGETCOACH <span className="text-white/20 not-italic">PRO</span></h1>
        <div className="text-right">
          <p className="text-[10px] font-bold text-slate-500 uppercase">Nettoformue</p>
          <p className="text-lg font-black text-green-400">{netWorth.toLocaleString()} kr.</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 lg:px-8 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* CIRKEL OVERBLIK */}
        <section className="lg:col-span-5 bg-slate-900/40 p-10 rounded-[3rem] border border-white/5 flex flex-col items-center">
          <h3 className="text-xs font-bold text-slate-500 uppercase mb-8">Maj Status</h3>
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="#1e293b" strokeWidth="2" />
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="#3b82f6" strokeWidth="2" 
                strokeDasharray={`${Math.min((brugt/income)*100, 100)} 100`} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black tracking-tighter">{tilbage.toLocaleString()}</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Tilbage</span>
            </div>
          </div>
        </section>

        {/* PORTEFØLJE & GÆLD */}
        <section className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-900/60 p-6 rounded-[2rem] border border-white/5">
              <p className="text-[10px] font-bold text-slate-500 uppercase mb-4">Aktier & ETF'er</p>
              {assets.map(a => (
                <div key={a.id} className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">{a.navn}</span>
                  <span className="font-bold">{a.belob.toLocaleString()} kr.</span>
                </div>
              ))}
            </div>
            <div className="bg-slate-900/60 p-6 rounded-[2rem] border border-white/5">
              <p className="text-[10px] font-bold text-slate-500 uppercase mb-4">Gældsafvikling</p>
              {debts.map(d => (
                <div key={d.id} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Restgæld</span>
                    <span className="font-bold text-red-400">{(d.total - d.afdraget).toLocaleString()} kr.</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-indigo-500 h-full" style={{ width: `${(d.afdraget/d.total)*100}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {["Q1", "Q2", "Q3", "Q4"].map(q => (
              <Link href="/budget/month" key={q} className="bg-slate-900/40 p-8 rounded-3xl border border-white/5 hover:border-blue-500 text-center transition-all">
                <span className="text-2xl font-black">{q}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* GLOBAL QUICK ADD */}
      <button onClick={() => setShowModal(true)} className="fixed bottom-8 right-8 w-20 h-20 bg-blue-600 rounded-full shadow-2xl flex items-center justify-center text-4xl font-light hover:scale-110 active:scale-95 transition-all z-40">+</button>

      {showModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 w-full max-w-md rounded-[3rem] p-10 border border-white/10">
            <h2 className="text-2xl font-black mb-8 text-center">Nyt køb (Maj)</h2>
            <div className="space-y-4">
              <input type="number" placeholder="0" className="w-full bg-slate-800 p-6 rounded-2xl text-4xl font-black outline-none border border-white/5 focus:border-blue-500 text-center" value={amount} onChange={e => setAmount(e.target.value)} autoFocus />
              <input type="text" placeholder="Beskrivelse" className="w-full bg-slate-800 p-5 rounded-2xl font-bold outline-none border border-white/5" value={note} onChange={e => setNote(e.target.value)} />
              <div className="grid grid-cols-2 gap-2">
                {["Mad & Indkøb", "Gældsafvikling", "Fritid", "Diverse"].map(category => (
                  <button key={category} onClick={() => setCat(category)} className={`p-4 rounded-2xl border-2 font-bold text-[10px] uppercase transition-all ${cat === category ? 'border-blue-500 bg-blue-500/10 text-blue-400' : 'border-white/5 bg-slate-800 text-slate-500'}`}>{category}</button>
                ))}
              </div>
              <button onClick={handleQuickAdd} className="w-full py-6 bg-blue-600 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-600/20">Gem Transaktion</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}