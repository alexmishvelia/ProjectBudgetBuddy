"use client";

import { useState } from "react";
import Link from "next/link";

export default function QuarterOverview() {
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);

  // Måneder i Q1
  const months = [
    { name: "Januar", status: "Afsluttet", overskud: "+2.450" },
    { name: "Februar", status: "I gang", overskud: "+1.100" },
    { name: "Marts", status: "Planlagt", overskud: "0" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-12">
      <header className="bg-white px-6 py-4 flex items-center gap-4 shadow-sm sticky top-0 z-20">
        <Link href="/dashboard" className="text-slate-400 hover:text-slate-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"></path></svg>
        </Link>
        <h1 className="text-xl font-black text-slate-900 tracking-tight">1. Kvartal 2026</h1>
      </header>

      <main className="max-w-xl mx-auto px-4 mt-8">
        <div className="mb-8">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Vælg måned</h2>
          <p className="text-slate-500 mt-1 font-medium">Dyk ned i detaljerne for hver måned</p>
        </div>

        <div className="space-y-4">
          {months.map((m) => (
            <Link 
              href="/budget/month" 
              key={m.name}
              className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex justify-between items-center hover:shadow-md hover:border-blue-500 transition-all group"
            >
              <div>
                <h3 className="text-2xl font-black text-slate-800 group-hover:text-blue-600 transition-colors">{m.name}</h3>
                <span className={`text-xs font-bold uppercase tracking-wider ${m.status === 'I gang' ? 'text-blue-500' : 'text-slate-400'}`}>
                  {m.status}
                </span>
              </div>
              <div className="text-right">
                <p className="text-lg font-black text-slate-900">{m.overskud} kr.</p>
                <p className="text-xs font-bold text-slate-400 uppercase">Overskud</p>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Q1 Statistik - giver det hurtige overblik */}
        <div className="mt-10 bg-blue-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-blue-100">
          <h3 className="font-bold opacity-80 uppercase text-xs tracking-widest mb-4">Samlet for Q1</h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-3xl font-black tracking-tighter">3.550 kr.</p>
              <p className="text-xs font-bold opacity-70 uppercase mt-1">Total opsparet</p>
            </div>
            <div>
              <p className="text-3xl font-black tracking-tighter">82%</p>
              <p className="text-xs font-bold opacity-70 uppercase mt-1">Budget overholdt</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}