import React, { useState } from 'react';
import { 
  BarChart3, Calendar, TrendingUp, Users, DollarSign, 
  CreditCard, Wallet, Download, Filter, CalendarCheck, UserCheck
} from 'lucide-react';
import { MOCK_PERSONNEL_STATS } from '../services/mockData';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, AreaChart, Area 
} from 'recharts';

const MOCK_REVENUE_DATA = [
  { name: 'Pzt', nakit: 4000, kart: 2400 },
  { name: 'Sal', nakit: 3000, kart: 1398 },
  { name: 'Çar', nakit: 2000, kart: 9800 },
  { name: 'Per', nakit: 2780, kart: 3908 },
  { name: 'Cum', nakit: 1890, kart: 4800 },
  { name: 'Cmt', nakit: 2390, kart: 3800 },
  { name: 'Paz', nakit: 3490, kart: 4300 },
];

export const ReportsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'EOD' | 'REVENUE' | 'PERSONNEL'>('EOD');
  const [dateFilter, setDateFilter] = useState('TODAY'); // TODAY, WEEK, MONTH

  // Determine active tab from URL if present
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    if(tab === 'EOD') setActiveTab('EOD');
    if(tab === 'REVENUE') setActiveTab('REVENUE');
    if(tab === 'PERSONNEL') setActiveTab('PERSONNEL');
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-3">
             <BarChart3 className="text-brand-500" /> Raporlama Merkezi
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">
             Finansal Veriler ve Performans Analizi
          </p>
        </div>
        
        <div className="flex gap-2">
           <button 
             onClick={() => setActiveTab('EOD')}
             className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'EOD' ? 'bg-brand-600 text-white shadow-lg' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}
           >
             <CalendarCheck size={16} /> Gün Sonu
           </button>
           <button 
             onClick={() => setActiveTab('REVENUE')}
             className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'REVENUE' ? 'bg-brand-600 text-white shadow-lg' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}
           >
             <TrendingUp size={16} /> Ciro Analizi
           </button>
           <button 
             onClick={() => setActiveTab('PERSONNEL')}
             className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'PERSONNEL' ? 'bg-brand-600 text-white shadow-lg' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}
           >
             <UserCheck size={16} /> Personel
           </button>
        </div>
      </div>

      {/* --- CONTENT: END OF DAY (GÜN SONU) --- */}
      {activeTab === 'EOD' && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4">
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <CalendarCheck size={120} className="text-white" />
                </div>
                <h3 className="text-white font-bold text-lg uppercase tracking-widest mb-8 border-b border-slate-800 pb-4">
                    {new Date().toLocaleDateString('tr-TR')} - Kasa Raporu
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800">
                        <div className="flex items-center gap-3 mb-2 text-slate-400 font-bold text-xs uppercase tracking-widest">
                            <Wallet size={16} /> Nakit Toplam
                        </div>
                        <p className="text-3xl font-black text-white">₺4,250.00</p>
                    </div>
                    <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800">
                        <div className="flex items-center gap-3 mb-2 text-slate-400 font-bold text-xs uppercase tracking-widest">
                            <CreditCard size={16} /> Kredi Kartı
                        </div>
                        <p className="text-3xl font-black text-white">₺8,120.00</p>
                    </div>
                    <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 relative overflow-hidden">
                        <div className="absolute inset-0 bg-brand-500/10"></div>
                        <div className="flex items-center gap-3 mb-2 text-brand-500 font-bold text-xs uppercase tracking-widest relative z-10">
                            <DollarSign size={16} /> Genel Toplam
                        </div>
                        <p className="text-4xl font-black text-white relative z-10">₺12,370.00</p>
                    </div>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-3xl">
                        <h4 className="text-red-500 font-bold text-xs uppercase tracking-widest mb-4">Günlük Giderler</h4>
                        <div className="space-y-2">
                             <div className="flex justify-between text-sm text-slate-300">
                                 <span>Yemek</span>
                                 <span className="font-bold text-white">₺350</span>
                             </div>
                             <div className="flex justify-between text-sm text-slate-300">
                                 <span>Temizlik Malz.</span>
                                 <span className="font-bold text-white">₺120</span>
                             </div>
                             <div className="pt-2 border-t border-red-500/20 flex justify-between font-bold text-white">
                                 <span>TOPLAM GİDER</span>
                                 <span>₺470</span>
                             </div>
                        </div>
                     </div>
                     
                     <div className="flex items-end justify-end">
                         <button className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold uppercase tracking-widest hover:bg-brand-500 hover:text-white transition-all shadow-xl flex items-center gap-3">
                             <Download size={20} /> Z-Raporu Yazdır
                         </button>
                     </div>
                </div>
            </div>
        </div>
      )}

      {/* --- CONTENT: REVENUE (CİRO) --- */}
      {activeTab === 'REVENUE' && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4">
             <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex gap-2">
                    <button onClick={() => setDateFilter('TODAY')} className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors ${dateFilter === 'TODAY' ? 'bg-brand-500 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>Günlük</button>
                    <button onClick={() => setDateFilter('WEEK')} className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors ${dateFilter === 'WEEK' ? 'bg-brand-500 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>Haftalık</button>
                    <button onClick={() => setDateFilter('MONTH')} className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors ${dateFilter === 'MONTH' ? 'bg-brand-500 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>Aylık</button>
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-xs font-bold">
                    <Calendar size={16} /> 
                    <span>Filtre: {dateFilter === 'TODAY' ? 'Bugün' : dateFilter === 'WEEK' ? 'Bu Hafta' : 'Bu Ay'}</span>
                </div>
             </div>

             <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                    data={MOCK_REVENUE_DATA}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                    <defs>
                        <linearGradient id="colorNakit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorKart" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₺${value}`} />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                    <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', color: '#fff' }}
                        itemStyle={{ color: '#fff' }}
                    />
                    <Legend />
                    <Area type="monotone" dataKey="nakit" stroke="#f97316" fillOpacity={1} fill="url(#colorNakit)" name="Nakit" />
                    <Area type="monotone" dataKey="kart" stroke="#3b82f6" fillOpacity={1} fill="url(#colorKart)" name="Kredi Kartı" />
                    </AreaChart>
                </ResponsiveContainer>
             </div>
        </div>
      )}

      {/* --- CONTENT: PERSONNEL (PERSONEL) --- */}
      {activeTab === 'PERSONNEL' && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4">
             <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                    <h3 className="font-bold text-slate-900 dark:text-white uppercase tracking-tight">Personel Performans Tablosu</h3>
                    <button className="text-xs font-bold text-brand-600 hover:text-brand-500 flex items-center gap-2"><Filter size={14}/> Detaylı Filtre</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 dark:bg-slate-950 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                            <tr>
                                <th className="px-6 py-4">Personel</th>
                                <th className="px-6 py-4">Pozisyon</th>
                                <th className="px-6 py-4 text-center">Müşteri Sayısı</th>
                                <th className="px-6 py-4 text-center">Puan</th>
                                <th className="px-6 py-4 text-right">Toplam Ciro</th>
                                <th className="px-6 py-4 text-right">Hak Ediş (Prim)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {MOCK_PERSONNEL_STATS.map(p => (
                                <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{p.fullName}</td>
                                    <td className="px-6 py-4 text-xs text-slate-500 uppercase font-bold">{p.role}</td>
                                    <td className="px-6 py-4 text-center font-mono text-slate-600 dark:text-slate-300">{p.customerCount}</td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="bg-brand-500/10 text-brand-500 px-2 py-1 rounded text-xs font-bold">{p.rating} / 5.0</span>
                                    </td>
                                    <td className="px-6 py-4 text-right font-bold text-slate-900 dark:text-white">₺{p.totalRevenue.toLocaleString()}</td>
                                    <td className="px-6 py-4 text-right font-bold text-green-500">₺{p.commission.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
             </div>
        </div>
      )}

    </div>
  );
};