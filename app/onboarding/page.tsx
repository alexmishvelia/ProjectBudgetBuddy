"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useBudget } from "../context/BudgetContext";

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const { updateBudgetData } = useBudget();

  const [formData, setFormData] = useState({ income: "", rent: "", otherFixed: "", status: "" });

  const finish = (overrides = {}) => {
    const final = { ...formData, ...overrides };
    updateBudgetData(final);
    router.push("/dashboard");
  };

  const inputStyle = "w-full text-3xl font-black text-slate-900 bg-transparent border-none focus:ring-0 p-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none";

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-black mb-6">Velkommen! Hvordan bor du?</h2>
            <div className="space-y-4">
              <button onClick={() => { setFormData({...formData, status: 'hjemme'}); setStep(2); }} className="w-full p-6 text-left border-2 rounded-3xl hover:border-blue-500 transition-all font-bold">Hjemmeboende</button>
              <button onClick={() => { setFormData({...formData, status: 'ude'}); setStep(2); }} className="w-full p-6 text-left border-2 rounded-3xl hover:border-blue-500 transition-all font-bold">Udeboende</button>
            </div>
          </div>
        )}
        {step === 2 && (
          <div>
            <h2 className="text-2xl font-black mb-2">Månedlig indkomst</h2>
            <p className="text-slate-500 mb-6 font-medium">Hvad får du udbetalt?</p>
            <div className="flex items-center border-2 border-slate-100 rounded-2xl px-5 py-4 mb-6">
              <input type="number" className={inputStyle} placeholder="0" autoFocus onChange={(e) => setFormData({...formData, income: e.target.value})} />
              <span className="font-bold text-slate-400 ml-2">kr.</span>
            </div>
            <button onClick={() => setStep(3)} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold">Fortsæt</button>
          </div>
        )}
        {step === 3 && (
          <div>
            <h2 className="text-2xl font-black mb-6">Faste udgifter</h2>
            <div className="space-y-4">
               <div className="bg-slate-50 p-4 rounded-2xl">
                  <label className="text-[10px] font-bold uppercase text-slate-400">Husleje / Kost</label>
                  <input type="number" className="w-full bg-transparent font-bold text-xl outline-none" placeholder="0" onChange={(e) => setFormData({...formData, rent: e.target.value})} />
               </div>
               <div className="bg-slate-50 p-4 rounded-2xl">
                  <label className="text-[10px] font-bold uppercase text-slate-400">Andet (Streaming, Fitness)</label>
                  <input type="number" className="w-full bg-transparent font-bold text-xl outline-none" placeholder="0" onChange={(e) => setFormData({...formData, otherFixed: e.target.value})} />
               </div>
               <button onClick={() => finish()} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold">Færdig</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}