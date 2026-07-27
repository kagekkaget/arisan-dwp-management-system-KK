import { Users, BarChart3, Sparkles, LogIn } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-teal-900 via-slate-900 to-teal-950 text-white flex flex-col items-center p-6">
      <div className="max-w-md w-full mt-16 text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-teal-400 to-cyan-300 flex items-center justify-center shadow-[0_0_40px_rgba(45,212,191,0.4)]">
          <Sparkles className="w-10 h-10 text-teal-900" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Arisan DWP</h1>
        <p className="text-teal-100 text-lg">Dispusip Kota Palembang</p>
        <div className="grid grid-cols-2 gap-3 mt-8">
          <a href="#" className="flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-white font-bold py-3 rounded-2xl transition shadow-lg shadow-teal-900/20">
            <LogIn size={18} /> Masuk
          </a>
          <a href="#" className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-2xl transition backdrop-blur border border-white/10">
            <Users size={18} /> Anggota
          </a>
        </div>
        <p className="text-sm text-teal-200">Web app ini gratis & bebas iklan. Traktir kopi untuk bantu biaya server?</p>
        <a href="#" className="inline-block bg-teal-600 hover:bg-teal-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">Download Source Code</a>
        <p className="text-xs text-teal-400">Open Source oleh MZF - 2026</p>
        <div className="grid grid-cols-3 gap-3 mt-6 text-sm">
          <div className="bg-white/5 rounded-xl p-3 border border-white/5"><BarChart3 size={20} className="mx-auto mb-1 text-teal-300" />Transparan</div>
          <div className="bg-white/5 rounded-xl p-3 border border-white/5"><Users size={20} className="mx-auto mb-1 text-cyan-300" />Terhubung</div>
          <div className="bg-white/5 rounded-xl p-3 border border-white/5"><Sparkles size={20} className="mx-auto mb-1 text-amber-300" />Cepat</div>
        </div>
      </div>
    </main>
  );
}
