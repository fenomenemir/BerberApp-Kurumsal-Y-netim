import React, { useState } from 'react';
import { 
  Calendar, MapPin, Star, Scissors, Clock, 
  ArrowRight, QrCode, LogOut, Heart, Search,
  History, CheckCircle2, ChevronRight
} from 'lucide-react';
import { MOCK_APPOINTMENTS } from '../services/mockData';

interface CustomerDashboardProps {
  onExit: () => void;
}

const PAST_VISITS = [
  { id: 101, date: '12 Ekim', time: '14:30', service: 'Saç Kesimi & Yıkama', price: 350 },
  { id: 102, date: '28 Eylül', time: '11:00', service: 'Sakal Tasarım & Bakım', price: 200 },
  { id: 103, date: '10 Eylül', time: '16:45', service: 'Saç Kesimi', price: 300 },
  { id: 104, date: '25 Ağustos', time: '13:00', service: 'Cilt Bakımı (Full)', price: 450 },
  { id: 105, date: '12 Ağustos', time: '10:30', service: 'Fön & Şekillendirme', price: 150 },
];

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ onExit }) => {
  const [activeTab, setActiveTab] = useState<'HOME' | 'APPOINTMENTS' | 'PROFILE'>('HOME');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       
       {/* Simulation Banner */}
       <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-500 rounded-lg text-white"><Scissors size={18}/></div>
          <div>
            <p className="text-[10px] font-black text-green-500 uppercase tracking-widest">MÜŞTERİ SİMÜLASYONU</p>
            <p className="text-xs font-bold text-white uppercase">Kayıtlı Müşteri Görünümü (Sadakat Modu)</p>
          </div>
        </div>
        <button 
          onClick={onExit}
          className="bg-green-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-green-600 transition-all"
        >
          ADMİNE DÖN
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Mobile Phone Frame Simulation */}
         <div className="lg:col-span-1 mx-auto w-full max-w-sm bg-black border-8 border-slate-800 rounded-[3rem] overflow-hidden shadow-2xl relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-slate-800 rounded-b-2xl z-20"></div>
            
            <div className="h-[700px] bg-slate-950 overflow-y-auto custom-scrollbar relative flex flex-col">
               
               {/* App Header */}
               <div className="p-6 pt-12 flex justify-between items-center bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800/50">
                  <div>
                      <h2 className="text-white font-bold text-lg">Elite Erkek Kuaförü</h2>
                      <p className="text-brand-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                        <CheckCircle2 size={10} /> Üye Müşteri
                      </p>
                  </div>
                  <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700 shadow-inner">
                      <span className="text-white font-bold text-xs">BD</span>
                  </div>
               </div>

               {/* Upcoming Appointment Card */}
               <div className="px-6 mt-6 mb-8">
                   <div className="bg-gradient-to-br from-brand-600 to-brand-700 rounded-3xl p-6 text-white shadow-xl shadow-brand-500/20 relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-transform">
                       <div className="absolute top-0 right-0 p-4 opacity-10"><Calendar size={80}/></div>
                       <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-1">SIRADAKİ RANDEVU</p>
                       <h3 className="text-xl font-bold">Saç Kesimi & Sakal</h3>
                       <p className="text-xs opacity-90 mb-4">Elite Erkek Kuaförü - Ali Usta</p>
                       
                       <div className="flex items-center gap-4 bg-black/20 p-3 rounded-xl backdrop-blur-sm border border-white/10">
                           <div className="flex items-center gap-2">
                               <Calendar size={14} /> <span className="text-xs font-bold">Bugün</span>
                           </div>
                           <div className="w-px h-4 bg-white/20"></div>
                           <div className="flex items-center gap-2">
                               <Clock size={14} /> <span className="text-xs font-bold">14:30</span>
                           </div>
                       </div>
                       
                       <button className="w-full mt-4 bg-white text-brand-600 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg">
                           <QrCode size={16} /> QR KODU GÖSTER
                       </button>
                   </div>
               </div>

               {/* Quick Actions (Categories) */}
               <div className="px-6 mb-8">
                   <div className="flex gap-4 overflow-x-auto pb-2 hide-scrollbar">
                       <div className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer group">
                           <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-white group-hover:border-brand-500 group-hover:bg-slate-800 transition-all shadow-lg"><Scissors size={24}/></div>
                           <span className="text-[10px] text-slate-400 font-bold uppercase group-hover:text-white">Randevu Al</span>
                       </div>
                       <div className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer group">
                           <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-white group-hover:border-brand-500 group-hover:bg-slate-800 transition-all shadow-lg"><History size={24}/></div>
                           <span className="text-[10px] text-slate-400 font-bold uppercase group-hover:text-white">Geçmiş</span>
                       </div>
                       <div className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer group">
                           <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-white group-hover:border-brand-500 group-hover:bg-slate-800 transition-all shadow-lg"><Star size={24}/></div>
                           <span className="text-[10px] text-slate-400 font-bold uppercase group-hover:text-white">Değerlendir</span>
                       </div>
                   </div>
               </div>

               {/* Past Visits List (Replaces Competitors) */}
               <div className="px-6 pb-24">
                   <div className="flex items-center justify-between mb-4">
                      <h3 className="text-white font-bold text-sm">Son İşlemlerim</h3>
                      <button className="text-[10px] font-bold text-brand-500 uppercase">Tümü</button>
                   </div>
                   
                   <div className="space-y-3">
                       {PAST_VISITS.map((visit) => (
                           <div key={visit.id} className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl flex items-center gap-4 hover:bg-slate-900 transition-colors">
                               <div className="flex flex-col items-center justify-center bg-slate-950 border border-slate-800 w-12 h-12 rounded-xl text-slate-400">
                                   <span className="text-[10px] font-bold uppercase leading-none">{visit.date.split(' ')[1]}</span>
                                   <span className="text-sm font-black text-white leading-none mt-0.5">{visit.date.split(' ')[0]}</span>
                               </div>
                               <div className="flex-1">
                                   <h4 className="text-white font-bold text-xs">{visit.service}</h4>
                                   <div className="flex items-center gap-2 mt-1">
                                      <p className="text-slate-500 text-[10px] font-bold flex items-center gap-1"><Clock size={10}/> {visit.time}</p>
                                      <p className="text-brand-500 text-[10px] font-bold">₺{visit.price}</p>
                                   </div>
                               </div>
                               <ChevronRight size={16} className="text-slate-600" />
                           </div>
                       ))}
                   </div>
               </div>

               {/* Bottom Nav */}
               <div className="mt-auto bg-slate-900/90 backdrop-blur-md border-t border-slate-800 p-4 flex justify-around items-center sticky bottom-0 z-30">
                   <button className="flex flex-col items-center gap-1 text-brand-500">
                       <Calendar size={20} />
                       <span className="text-[9px] font-bold">Randevu</span>
                   </button>
                   <button className="flex flex-col items-center gap-1 text-slate-500 hover:text-white transition-colors">
                       <History size={20} />
                       <span className="text-[9px] font-bold">İşlemler</span>
                   </button>
                   <button className="flex flex-col items-center gap-1 text-slate-500 hover:text-white transition-colors">
                       <Scissors size={20} />
                       <span className="text-[9px] font-bold">Profil</span>
                   </button>
               </div>

            </div>
         </div>

         {/* Info Panel for Admin */}
         <div className="lg:col-span-2 space-y-6">
             <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem]">
                 <h2 className="text-2xl font-bold text-white mb-4">Müşteri Deneyimi: Sadık Üye</h2>
                 <p className="text-slate-400 text-sm leading-relaxed mb-6">
                     Bu simülasyon, bir berbere <strong>kayıt olmuş ve aktivasyonu tamamlanmış</strong> müşterinin ekranını gösterir. 
                     Sistem, sadakat döngüsünü korumak amacıyla rakip işletme önerilerini gizler ve bunun yerine müşterinin geçmiş işlemlerini öne çıkarır.
                 </p>
                 
                 <div className="grid grid-cols-2 gap-4">
                     <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
                         <h4 className="text-brand-500 font-bold text-sm uppercase mb-2">Kısıtlamalar</h4>
                         <ul className="space-y-2 text-xs text-slate-400">
                             <li className="flex items-center gap-2 text-red-400"><div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div> 'Yakındaki Berberler' Modülü Gizli</li>
                             <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-600 rounded-full"></div> Sadece Kayıtlı İşletme Görünür</li>
                         </ul>
                     </div>
                     <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
                         <h4 className="text-green-500 font-bold text-sm uppercase mb-2">Öne Çıkanlar</h4>
                         <div className="space-y-2 text-xs text-slate-400">
                             <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> Geçmiş Randevu Detayları</li>
                             <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> Tek Tıkla 'Tekrar Randevu'</li>
                             <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> QR Kod Sadakat Sistemi</li>
                         </div>
                     </div>
                 </div>
             </div>
         </div>
      </div>
    </div>
  );
};