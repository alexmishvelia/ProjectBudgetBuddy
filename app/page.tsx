"use client"; 

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Midlertidig logik der sender brugeren videre
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50 font-sans">
      <div className="w-full max-w-md">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <h1 className="text-3xl font-black text-center text-slate-900 mb-2 tracking-tight">DinBudgetCoach</h1>
          <p className="text-center text-slate-500 mb-8 font-medium">Log ind for at se dit budget</p>
          
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-1">Email</label>
              <input type="email" name="email" id="email" className="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors" required />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-slate-700 mb-1">Adgangskode</label>
              <input type="password" name="password" id="password" className="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors" required />
            </div>
            
            <div className="pt-2">
              <button type="submit" className="w-full flex justify-center py-4 px-4 rounded-2xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors shadow-lg shadow-blue-100">
                Log ind
              </button>
            </div>
          </form>

          <p className="text-center text-sm text-slate-500 mt-8 font-medium">
            Har du ikke en konto?
            <Link href="/onboarding" className="font-bold text-blue-600 hover:text-blue-700 ml-1">
              Opret her
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}