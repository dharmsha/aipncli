import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AICard from '@/components/AICard';
import { aiData } from '@/lib/data';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-blue-100">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-blue-200/20 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] rounded-full bg-purple-200/20 blur-[120px]" />
      </div>

      <Header />
      
      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            The Future of AI is here
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
            Explore the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Pencil AI</span> <br />
            Ecosystem
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Discover a curated collection of world-class AI tools designed to amplify your creativity and productivity.
          </p>

          {/* Quick Stats/Badges */}
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            {['18+ Tools', 'Real-time Updates', 'Free Tiers'].map((label) => (
              <span key={label} className="px-4 py-2 bg-white shadow-sm border border-slate-200 rounded-2xl text-sm font-medium text-slate-700">
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Grid Section */}
        <div className="relative">
          {/* Subtle Label */}
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-lg font-bold text-slate-800">Featured Directory</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-slate-200 to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiData.map((ai) => (
              <AICard key={ai.id} ai={ai} />
            ))}
          </div>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="py-12 text-center border-t border-slate-200 mt-20">
        <p className="text-slate-400 text-sm">
          © 2026 Pencil AI Dashboard. All rights reserved.
        </p>
      </footer>
    </div>
  );
}