import React, { useState } from 'react';
import { MOCK_METRICS, TODAY_APPOINTMENTS, TOP_BARBERS } from '../services/mockData';
import { generateExecutiveSummary } from '../services/geminiService';
import { 
  TrendingUp, DollarSign, Wand2, 
  Calendar, Scissors, Trophy, Clock, 
  ArrowUpRight, Zap
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  const handleGenerateInsight = async () => {
    setLoadingInsight(true);
    const text = await generateExecutiveSummary(MOCK_METRICS);
    setInsight(text);
    setLoadingInsight(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
           <div className="p-5 bg-slate-900 border border-slate-800 rounded-[2rem] shadow-2xl shadow-brand-500/20 orange-glow group hover:scale-105 transition-transform duration-300">
              <Scissors className="text-brand-500 group-hover:text-white transition-colors" size={42} strokeWidth={1.5} />
           </div>
           <div>
              <h1 className="text-5xl font-black text-white tracking-tighter uppercase leading-none drop-shadow-lg">
                BERBER<span className="text-brand-500">APP</span>
              </h1>
              <div className="flex items-center gap-3 mt-2">
                 <div className="h-0.5 w-8 bg-brand-500"></div>
                 <p className="text-slate-400 text-[11px] font-bold uppercase tracking-[0.3em]">SİSTEM GENEL OPERASYON MERKEZİ</p>
              </div>
           </div>
        </div>
        <button 
           onClick={handleGenerateInsight}
           disabled={loadingInsight}
           className="flex items-center gap-3 bg-white text-slate-950 px-8 py-4 rounded-2xl text-xs font-bold tracking-widest uppercase transition-all shadow-2xl hover:bg-brand-500 hover:text-white disabled:opacity-50 group"
        >
          <Zap size={18} fill="currentColor" className="group-hover:animate-pulse" />
          {loadingInsight ? 'İÇGÖRÜ TOPLANIYOR...' : 'AI STRATEJİK ANALİZ'}
        </button>
      </div>

      {insight && (
        <div className="bg-slate-900 border-2 border-brand-500 p-8 rounded-[2.5rem] relative overflow-hidden shadow-2xl animate-in slide-in-from-top-6 duration-700">
          <div className="absolute -right-10 -bottom-10 opacity-5 rotate-12 scale-150">
            <Zap size={200} className="text-brand-500" />
          </div>
          <h3 className="text-brand-500 font-bold text-xs uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
            <Wand2 size={20} /> AI SİSTEM ÖZETİ
          </h3>
          <p className="text-slate-300 text-sm font-medium leading-relaxed whitespace-pre-wrap uppercase tracking-tight italic relative z-10">
            {insight}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="TOPLAM İŞLETME" value={MOCK_METRICS.totalUsers.toString()} change="+12" isPositive={true} icon={<Scissors size={24}/>} />
        <StatCard title="GÜNLÜK CİRO" value={`₺${(MOCK_METRICS.monthlyRevenue / 30).toFixed(0).toLocaleString()}`} change="+%5" isPositive={true} icon={<DollarSign size={24}/>} />
        <StatCard title="AKTİF RANDEVU" value="1,248" change="+%14" isPositive={true} icon={<Calendar size={24}/>} />
        <StatCard title="SİSTEM YÜKÜ" value={`%${MOCK_METRICS.activeUserRate}`} change="STABİL" isPositive={true} icon={<TrendingUp size={24}/>} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-slate-900/50 border border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden">
           <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-950/40">
              <h3 className="font-bold text-xs uppercase tracking-[0.3em] text-white flex items-center gap-4">
                 <Clock className="text-brand-500" size={20} /> MOBİL RANDEVU AKIŞI
              </h3>
              <span className="bg-brand-500 text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest animate-pulse">CANLI</span>
           </div>
           <div className="overflow-x-auto">
              <table className="w-full text-left">
                 <thead className="bg-slate-950 text-[10px] font-bold uppercase tracking-widest text-slate-500 border-b border-slate-800">
                    <tr>
                       <th className="px-8 py-5">Müşteri</th>
                       <th className="px-8 py-5">İşletme</th>
                       <th className="px-8 py-5">Saat</th>
                       <th className="px-8 py-5 text-right">Durum</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-800">
                    {TODAY_APPOINTMENTS.map((app) => (
                       <tr key={app.id} className="hover:bg-slate-900 transition-colors">
                          <td className="px-8 py-5 font-bold uppercase text-white text-sm">{app.customerName}</td>
                          <td className="px-8 py-5 font-semibold text-slate-500 text-xs italic">{app.barberShop}</td>
                          <td className="px-8 py-5 font-mono font-bold text-brand-500 text-sm">{app.time}</td>
                          <td className="px-8 py-5 text-right">
                             <span className={`px-3 py-1 rounded-xl text-[9px] font-bold uppercase tracking-widest ${app.status === 'UPCOMING' ? 'bg-brand-500/10 text-brand-500 border border-brand-500/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'}`}>
                                {app.status === 'UPCOMING' ? 'BEKLEMEDE' : 'TAMAMLANDI'}
                             </span>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-8">
           <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden flex-1">
              <div className="p-8 border-b border-slate-800 bg-slate-950/40">
                 <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-white flex items-center gap-4">
                    <Trophy className="text-brand-500" size={20} /> LİDER İŞLETMELER
                 </h3>
              </div>
              <div className="p-8 space-y-6">
                 {TOP_BARBERS.map((barber, index) => (
                    <div key={index} className="flex items-center justify-between group">
                       <div className="flex items-center gap-5">
                          <div className="w-10 h-10 rounded-2xl bg-slate-800 flex items-center justify-center font-bold text-slate-500 text-xs border border-slate-700 group-hover:bg-brand-500 group-hover:text-white group-hover:border-brand-500 transition-all">
                             {index + 1}
                          </div>
                          <div>
                             <p className="text-sm font-bold text-white uppercase tracking-tight">{barber.shopName}</p>
                             <p className="text-[9px] font-bold text-brand-500 uppercase tracking-widest mt-0.5">{barber.plan}</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <p className="text-xs font-bold text-white">{barber.appointmentCount} RDV</p>
                          <div className="w-20 h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden shadow-inner">
                             <div className="h-full bg-brand-500 orange-glow" style={{ width: `${barber.usageScore}%` }}></div>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{title: string, value: string, change: string, isPositive: boolean, icon: React.ReactNode}> = ({ title, value, change, isPositive, icon }) => (
  <div className="bg-slate-900 p-8 rounded-[2rem] border border-slate-800 shadow-2xl flex flex-col justify-between group hover:border-brand-500 transition-all overflow-hidden relative">
    <div className="absolute -right-2 -top-2 opacity-[0.03] group-hover:opacity-[0.08] group-hover:scale-110 transition-all text-white">
      {icon}
    </div>
    <div className="flex justify-between items-start mb-6">
      <div className="p-3 bg-slate-950 rounded-2xl group-hover:bg-brand-500 group-hover:text-white text-brand-500 transition-all shadow-inner">
        {icon}
      </div>
      <div className={`flex items-center text-[10px] font-bold uppercase tracking-widest ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {change} <ArrowUpRight size={14} className="ml-1" />
      </div>
    </div>
    <div>
      <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">{title}</p>
      <h3 className="text-4xl font-bold text-white tracking-tight">{value}</h3>
    </div>
  </div>
);