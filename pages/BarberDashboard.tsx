
import React, { useState, useRef } from 'react';
import { 
  Scissors, Calendar, Users, ShoppingBag, 
  Settings, MessageSquare, ArrowLeft, Clock,
  Check, X, Zap, ShieldCheck, AlertTriangle,
  Plus, Image as ImageIcon, ThumbsUp, Star, MapPin,
  Package, DollarSign, FileText, Camera, Upload,
  BarChart3, CalendarCheck, TrendingUp, UserCheck, Wallet, CreditCard, Download, Filter
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { User, UnitType, FinancialItem } from '../types';
import { MOCK_PERSONNEL_STATS, MOCK_APPOINTMENTS } from '../services/mockData';

interface BarberDashboardProps {
  barber: User;
  onExit: () => void;
}

const MOCK_FEED = [
  { id: 1, type: 'REVIEW', user: 'Ahmet Yılmaz', avatar: 'AY', content: 'Harika bir deneyimdi, Ali beyin ellerine sağlık!', rating: 5, time: '2 saat önce', image: null },
  { id: 2, type: 'CAMPAIGN', user: 'İşletme Duyurusu', avatar: 'admin', content: '🔥 Cuma gününe özel tüm cilt bakımlarında %20 indirim!', rating: null, time: '5 saat önce', image: 'campaign_banner' },
  { id: 3, type: 'PHOTO', user: 'Mehmet Demir', avatar: 'MD', content: 'Yeni tarzım nasıl olmuş?', rating: 5, time: '1 gün önce', image: 'haircut_photo' },
];

const MOCK_REVENUE_DATA = [
  { name: 'Pzt', nakit: 4000, kart: 2400 },
  { name: 'Sal', nakit: 3000, kart: 1398 },
  { name: 'Çar', nakit: 2000, kart: 9800 },
  { name: 'Per', nakit: 2780, kart: 3908 },
  { name: 'Cum', nakit: 1890, kart: 4800 },
  { name: 'Cmt', nakit: 2390, kart: 3800 },
  { name: 'Paz', nakit: 3490, kart: 4300 },
];

export const BarberDashboard: React.FC<BarberDashboardProps> = ({ barber, onExit }) => {
  const [activeTab, setActiveTab] = useState('SCHEDULE');
  const [reportTab, setReportTab] = useState<'EOD' | 'REVENUE' | 'PERSONNEL'>('EOD');
  const [isAddCustomerOpen, setIsAddCustomerOpen] = useState(false);
  
  // Profile Picture State
  const [profileImage, setProfileImage] = useState<string | null>(barber.avatarUrl || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Finance State matching Admin
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [itemType, setItemType] = useState<1 | 2 | 3 | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    unit: 'ADET' as UnitType,
    buyingPrice: '',
    sellingPrice: '',
    quantity: '',
    description: ''
  });

  const isPro = barber.subscriptionPlan === 'PRO' || barber.subscriptionPlan === 'PREMIUM' || barber.subscriptionPlan === 'ELITE';

  // --- Image Upload Handler ---
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // --- Modals ---
  
  const AddCustomerModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
        <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-3xl p-8 shadow-2xl relative">
            <button onClick={() => setIsAddCustomerOpen(false)} className="absolute top-6 right-6 text-slate-500 hover:text-white"><X size={24}/></button>
            <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-6 flex items-center gap-3">
               <Users className="text-brand-500" /> Hızlı Müşteri Kaydı
            </h3>
            <div className="space-y-4">
               <input type="text" placeholder="Ad Soyad" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" />
               <input type="tel" placeholder="Cep Telefonu (Giriş için)" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" />
               <input type="email" placeholder="E-Posta (Opsiyonel)" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" />
               <button onClick={() => setIsAddCustomerOpen(false)} className="w-full bg-brand-600 hover:bg-brand-500 text-white py-4 rounded-xl font-bold uppercase tracking-wide mt-2">Kaydet</button>
            </div>
        </div>
    </div>
  );

  const handleSaveItem = () => {
      // Simulation: Just close
      setIsAddItemOpen(false);
      setItemType(null);
      setFormData({ name: '', unit: 'ADET', buyingPrice: '', sellingPrice: '', quantity: '', description: '' });
      alert("Kayıt simülasyon ortamına eklendi.");
  };

  const getTypeName = (type: 1 | 2 | 3) => {
    if (type === 1) return 'ÜRÜN';
    if (type === 2) return 'MASRAF';
    return 'MALZEME';
  };

  const AddItemModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
        <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-3xl p-8 shadow-2xl relative">
            <button onClick={() => { setIsAddItemOpen(false); setItemType(null); }} className="absolute top-6 right-6 text-slate-500 hover:text-white"><X size={24}/></button>
            
            <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 rounded-xl text-white ${itemType === 1 ? 'bg-blue-500' : itemType === 2 ? 'bg-red-500' : 'bg-brand-500'}`}>
                    {itemType === 1 && <ShoppingBag size={24} />}
                    {itemType === 2 && <DollarSign size={24} />}
                    {itemType === 3 && <Package size={24} />}
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-tight">
                    YENİ {getTypeName(itemType!)} GİRİŞİ
                </h3>
            </div>

            <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">
                            {itemType === 1 ? 'Ürün Adı' : itemType === 2 ? 'Masraf Adı' : 'Malzeme Adı'}
                        </label>
                        <input 
                            type="text" 
                            value={formData.name} 
                            onChange={e => setFormData({...formData, name: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" 
                        />
                    </div>
                    
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Birim Cinsi</label>
                        <select 
                            value={formData.unit}
                            onChange={e => setFormData({...formData, unit: e.target.value as UnitType})}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
                        >
                            <option>ADET</option>
                            <option>KG</option>
                            <option>LT</option>
                            <option>PAKET</option>
                            <option>GRAM</option>
                        </select>
                    </div>

                    <div className="space-y-1">
                         <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Miktar / Adet</label>
                         <input 
                            type="number" 
                            value={formData.quantity}
                            onChange={e => setFormData({...formData, quantity: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" 
                        />
                    </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Alış Fiyatı (TL)</label>
                        <input 
                            type="number" 
                            placeholder="0.00" 
                            value={formData.buyingPrice}
                            onChange={e => setFormData({...formData, buyingPrice: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" 
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Satış Fiyatı (TL)</label>
                        <input 
                            type="number" 
                            placeholder="0.00" 
                            value={formData.sellingPrice}
                            onChange={e => setFormData({...formData, sellingPrice: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" 
                        />
                    </div>
                    </div>

                    <div className="space-y-1">
                         <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Açıklama</label>
                         <textarea 
                            rows={3} 
                            value={formData.description}
                            onChange={e => setFormData({...formData, description: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
                        ></textarea>
                    </div>

                    <button onClick={handleSaveItem} className="w-full bg-brand-600 hover:bg-brand-500 text-white py-4 rounded-xl font-bold uppercase tracking-wide mt-4">Kaydet</button>
            </div>
        </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {isAddCustomerOpen && <AddCustomerModal />}
      {isAddItemOpen && <AddItemModal />}

      {/* Simulation Banner */}
      <div className="bg-brand-500/10 border border-brand-500/30 p-4 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-brand-500" size={24} />
          <div>
            <p className="text-[10px] font-black text-brand-500 uppercase tracking-widest">SİMÜLASYON MODU AKTİF</p>
            <p className="text-xs font-bold text-white uppercase">{barber.companyName} olarak görüntülüyorsunuz. (Paket: {barber.subscriptionPlan})</p>
          </div>
        </div>
        <button 
          onClick={onExit}
          className="bg-brand-500 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-brand-500 transition-all"
        >
          ADMİNE DÖN
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Barber Navigation & Profile */}
        <div className="w-full md:w-64 space-y-6">
           
           {/* Profile Picture Upload Section */}
           <div className="flex flex-col items-center text-center space-y-3 p-6 bg-slate-900 border border-slate-800 rounded-3xl relative overflow-hidden group shadow-lg">
             {/* Hidden File Input */}
             <input 
               type="file" 
               ref={fileInputRef} 
               className="hidden" 
               accept="image/*"
               onChange={handleImageUpload}
             />
             
             {/* Image Container */}
             <div 
               onClick={triggerFileInput}
               className="relative w-28 h-28 rounded-full border-4 border-slate-800 shadow-2xl cursor-pointer group-hover:border-brand-500 transition-all duration-300"
             >
               {profileImage ? (
                 <img src={profileImage} alt="Profile" className="w-full h-full rounded-full object-cover" />
               ) : (
                 <div className="w-full h-full bg-slate-800 rounded-full flex items-center justify-center text-slate-600 group-hover:text-slate-400">
                   <Users size={40} />
                 </div>
               )}
               
               {/* Overlay on Hover */}
               <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                 <Camera className="text-white drop-shadow-lg" size={28} />
               </div>
               
               {/* Plus badge */}
               <div className="absolute bottom-1 right-1 bg-brand-500 text-white p-1.5 rounded-full border-4 border-slate-900 shadow-sm">
                  <Upload size={12} strokeWidth={3} />
               </div>
             </div>

             <div className="w-full">
                <h3 className="text-white font-bold text-base uppercase tracking-tight">{barber.fullName}</h3>
                <p className="text-brand-500 text-[10px] font-black uppercase tracking-widest mt-1 truncate">{barber.companyName}</p>
             </div>
             
             <button 
               onClick={triggerFileInput}
               className="text-[9px] font-bold text-slate-500 uppercase tracking-widest hover:text-white transition-colors flex items-center gap-1"
             >
               <ImageIcon size={10} /> Fotoğrafı Değiştir
             </button>
           </div>

           {/* Navigation Links */}
           <div className="space-y-2">
             <BarberNavLink icon={<Calendar size={18}/>} label="RANDEVULAR" active={activeTab === 'SCHEDULE'} onClick={() => setActiveTab('SCHEDULE')} />
             <BarberNavLink icon={<Users size={18}/>} label="MÜŞTERİLER" active={activeTab === 'CUSTOMERS'} onClick={() => setActiveTab('CUSTOMERS')} />
             
             {isPro && (
               <>
                 <BarberNavLink icon={<ShoppingBag size={18}/>} label="STOK & FİNANS" active={activeTab === 'STOCK'} onClick={() => setActiveTab('STOCK')} />
                 <BarberNavLink icon={<BarChart3 size={18}/>} label="RAPORLAR" active={activeTab === 'REPORTS'} onClick={() => setActiveTab('REPORTS')} />
                 <BarberNavLink icon={<MessageSquare size={18}/>} label="SMS KAMPANYA" active={activeTab === 'SMS'} onClick={() => setActiveTab('SMS')} />
               </>
             )}
             
             <BarberNavLink icon={<Settings size={18}/>} label="İŞLETME AYARLARI" active={activeTab === 'SETTINGS'} onClick={() => setActiveTab('SETTINGS')} />
           </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-6">
           
           {/* SCHEDULE TAB - GRID VIEW */}
           {activeTab === 'SCHEDULE' && (
             <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg text-white uppercase tracking-tight">Günlük Akış</h3>
                    <span className="text-xs text-brand-500 font-bold bg-brand-500/10 px-3 py-1 rounded-full">{MOCK_APPOINTMENTS.length} Randevu</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {MOCK_APPOINTMENTS.map(app => (
                        <div key={app.id} className="bg-slate-900 border border-slate-800 p-4 rounded-3xl flex flex-col items-center text-center gap-3 hover:border-brand-500 transition-all group relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-2 opacity-10">
                                <Calendar size={64} className="text-white" />
                            </div>
                            <img src={app.img} alt={app.name} className="w-16 h-16 rounded-full object-cover border-2 border-slate-700 group-hover:border-brand-500 transition-colors" />
                            <div>
                                <h4 className="text-sm font-bold text-white uppercase">{app.name}</h4>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">{app.service}</p>
                            </div>
                            <div className="mt-auto bg-slate-950 w-full py-2 rounded-xl border border-slate-800 flex items-center justify-center gap-2">
                                <Clock size={14} className="text-brand-500" />
                                <span className="text-xs font-bold text-white font-mono">{app.time}</span>
                            </div>
                        </div>
                    ))}
                    {/* Empty Slot Placeholder */}
                    <div className="bg-slate-950 border border-slate-800 border-dashed p-4 rounded-3xl flex flex-col items-center justify-center text-center gap-3 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
                        <Plus size={32} className="text-slate-600" />
                        <span className="text-[10px] font-bold text-slate-500 uppercase">Manuel Randevu</span>
                    </div>
                </div>
             </div>
           )}

           {/* CUSTOMERS TAB - SOCIAL FEED */}
           {activeTab === 'CUSTOMERS' && (
             <div className="space-y-6">
                 <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg text-white uppercase tracking-tight">Müşteri Etkileşimi</h3>
                    <button onClick={() => setIsAddCustomerOpen(true)} className="bg-white text-slate-900 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide hover:bg-brand-500 hover:text-white transition-all flex items-center gap-2">
                        <Plus size={16} /> Yeni Müşteri
                    </button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Feed Column */}
                    <div className="lg:col-span-2 space-y-4">
                        {MOCK_FEED.map(post => (
                            <div key={post.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-brand-500 border border-slate-700">
                                            {post.avatar === 'admin' ? <Scissors size={18}/> : post.avatar}
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-white">{post.user}</h4>
                                            <span className="text-[10px] text-slate-500">{post.time}</span>
                                        </div>
                                    </div>
                                    {post.type === 'REVIEW' && (
                                        <div className="flex text-yellow-500"><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /></div>
                                    )}
                                </div>
                                
                                <p className="text-sm text-slate-300 font-medium">{post.content}</p>
                                
                                {post.image && (
                                    <div className="h-48 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center text-slate-600 uppercase font-bold text-xs tracking-widest">
                                        <ImageIcon size={24} className="mr-2"/> {post.image} placeholder
                                    </div>
                                )}

                                <div className="pt-3 border-t border-slate-800 flex gap-4">
                                    <button className="text-slate-500 hover:text-brand-500 text-xs font-bold flex items-center gap-2"><ThumbsUp size={14} /> BEĞEN</button>
                                    <button className="text-slate-500 hover:text-white text-xs font-bold flex items-center gap-2"><MessageSquare size={14} /> YANITLA</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Sidebar Column */}
                    <div className="space-y-4">
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5">
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Popüler Hizmetler</h4>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs text-white font-bold"><span className="text-slate-400">#1</span> Saç Kesimi <span className="text-brand-500">142</span></div>
                                <div className="flex justify-between text-xs text-white font-bold"><span className="text-slate-400">#2</span> Sakal Tasarım <span className="text-brand-500">98</span></div>
                                <div className="flex justify-between text-xs text-white font-bold"><span className="text-slate-400">#3</span> Cilt Bakımı <span className="text-brand-500">45</span></div>
                            </div>
                        </div>
                    </div>
                </div>
             </div>
           )}

           {/* REPORTS TAB (NEW) */}
           {activeTab === 'REPORTS' && (
             <div className="space-y-6 animate-in slide-in-from-right duration-500">
                
                {/* Reports Navigation */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                    <h3 className="font-bold text-lg text-white uppercase tracking-tight flex items-center gap-2">
                         <BarChart3 className="text-brand-500"/> Raporlama Merkezi
                    </h3>
                    <div className="flex gap-2">
                        <button 
                            onClick={() => setReportTab('EOD')}
                            className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${reportTab === 'EOD' ? 'bg-brand-600 text-white shadow-lg' : 'bg-slate-900 text-slate-500 border border-slate-800'}`}
                        >
                            <CalendarCheck size={14} /> Gün Sonu
                        </button>
                        <button 
                            onClick={() => setReportTab('REVENUE')}
                            className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${reportTab === 'REVENUE' ? 'bg-brand-600 text-white shadow-lg' : 'bg-slate-900 text-slate-500 border border-slate-800'}`}
                        >
                            <TrendingUp size={14} /> Ciro
                        </button>
                        <button 
                            onClick={() => setReportTab('PERSONNEL')}
                            className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${reportTab === 'PERSONNEL' ? 'bg-brand-600 text-white shadow-lg' : 'bg-slate-900 text-slate-500 border border-slate-800'}`}
                        >
                            <UserCheck size={14} /> Personel
                        </button>
                    </div>
                </div>

                {/* EOD Report Content */}
                {reportTab === 'EOD' && (
                    <div className="space-y-6 animate-in fade-in">
                        <div className="bg-slate-900 border border-slate-800 p-6 rounded-[2rem] relative overflow-hidden shadow-2xl">
                            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-6 border-b border-slate-800 pb-4">
                                {new Date().toLocaleDateString('tr-TR')} - Kasa Raporu
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800">
                                    <div className="flex items-center gap-3 mb-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                                        <Wallet size={14} /> Nakit Toplam
                                    </div>
                                    <p className="text-2xl font-black text-white">₺4,250.00</p>
                                </div>
                                <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800">
                                    <div className="flex items-center gap-3 mb-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                                        <CreditCard size={14} /> Kredi Kartı
                                    </div>
                                    <p className="text-2xl font-black text-white">₺8,120.00</p>
                                </div>
                                <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-brand-500/10"></div>
                                    <div className="flex items-center gap-3 mb-2 text-brand-500 font-bold text-[10px] uppercase tracking-widest relative z-10">
                                        <DollarSign size={14} /> Genel Toplam
                                    </div>
                                    <p className="text-3xl font-black text-white relative z-10">₺12,370.00</p>
                                </div>
                            </div>
                            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-3xl">
                                    <h4 className="text-red-500 font-bold text-[10px] uppercase tracking-widest mb-4">Günlük Giderler</h4>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-xs text-slate-300">
                                            <span>Yemek</span>
                                            <span className="font-bold text-white">₺350</span>
                                        </div>
                                        <div className="flex justify-between text-xs text-slate-300">
                                            <span>Temizlik</span>
                                            <span className="font-bold text-white">₺120</span>
                                        </div>
                                        <div className="pt-2 border-t border-red-500/20 flex justify-between font-bold text-white text-xs">
                                            <span>TOPLAM</span>
                                            <span>₺470</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-end justify-end">
                                    <button className="bg-white text-slate-900 px-6 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-brand-500 hover:text-white transition-all shadow-xl flex items-center gap-2">
                                        <Download size={16} /> Z-Raporu Yazdır
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Revenue Report Content */}
                {reportTab === 'REVENUE' && (
                     <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl h-[400px] animate-in fade-in">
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
                            <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `₺${value}`} />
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
                )}

                {/* Personnel Report Content */}
                {reportTab === 'PERSONNEL' && (
                     <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-xl overflow-hidden animate-in fade-in">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-950 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                                    <tr>
                                        <th className="px-6 py-4">Personel</th>
                                        <th className="px-6 py-4">Pozisyon</th>
                                        <th className="px-6 py-4 text-center">Müşteri</th>
                                        <th className="px-6 py-4 text-center">Puan</th>
                                        <th className="px-6 py-4 text-right">Ciro</th>
                                        <th className="px-6 py-4 text-right">Prim</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800">
                                    {MOCK_PERSONNEL_STATS.map(p => (
                                        <tr key={p.id} className="hover:bg-slate-800/50 transition-colors">
                                            <td className="px-6 py-4 font-bold text-white text-xs">{p.fullName}</td>
                                            <td className="px-6 py-4 text-[10px] text-slate-500 uppercase font-bold">{p.role}</td>
                                            <td className="px-6 py-4 text-center font-mono text-slate-300 text-xs">{p.customerCount}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="bg-brand-500/10 text-brand-500 px-2 py-1 rounded text-[10px] font-bold">{p.rating} / 5.0</span>
                                            </td>
                                            <td className="px-6 py-4 text-right font-bold text-white text-xs">₺{p.totalRevenue.toLocaleString()}</td>
                                            <td className="px-6 py-4 text-right font-bold text-green-500 text-xs">₺{p.commission.toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
             </div>
           )}

           {/* STOCK & FINANCE TAB */}
           {activeTab === 'STOCK' && (
              <div className="space-y-6">
                 <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg text-white uppercase tracking-tight">Stok ve Gider Yönetimi</h3>
                    
                    <div className="flex gap-2">
                        <button 
                            onClick={() => { setItemType(1); setIsAddItemOpen(true); }}
                            className="bg-blue-600 text-white px-3 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wide hover:bg-blue-500 transition-all flex items-center gap-2 shadow-lg"
                        >
                            <ShoppingBag size={14} /> Ürün
                        </button>
                        <button 
                            onClick={() => { setItemType(2); setIsAddItemOpen(true); }}
                            className="bg-red-600 text-white px-3 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wide hover:bg-red-500 transition-all flex items-center gap-2 shadow-lg"
                        >
                            <DollarSign size={14} /> Masraf
                        </button>
                        <button 
                            onClick={() => { setItemType(3); setIsAddItemOpen(true); }}
                            className="bg-brand-600 text-white px-3 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wide hover:bg-brand-500 transition-all flex items-center gap-2 shadow-lg"
                        >
                            <Package size={14} /> Malzeme
                        </button>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <StockCard label="HAVLU (BEYAZ)" stock="42 ADET" status="İYİ" />
                    <StockCard label="KOLONYA (LİMON)" stock="2 LT" status="KRİTİK" isCritical />
                 </div>
              </div>
           )}
        </div>
      </div>
    </div>
  );
};

const BarberNavLink: React.FC<{icon: any, label: string, active: boolean, onClick: () => void}> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${active ? 'bg-brand-500 text-white shadow-xl orange-glow' : 'bg-slate-900 text-slate-500 border border-slate-800 hover:text-white'}`}
  >
    {icon} {label}
  </button>
);

const StockCard: React.FC<{label: string, stock: string, status: string, isCritical?: boolean}> = ({ label, stock, status, isCritical }) => (
  <div className={`p-6 rounded-3xl border-2 ${isCritical ? 'border-red-500 bg-red-500/5' : 'border-slate-800 bg-slate-900'} flex flex-col justify-between`}>
     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{label}</p>
     <h4 className={`text-2xl font-black ${isCritical ? 'text-red-500' : 'text-white'}`}>{stock}</h4>
     <span className={`mt-4 px-3 py-1 rounded-lg text-[9px] font-black w-fit uppercase ${isCritical ? 'bg-red-500 text-white' : 'bg-slate-800 text-slate-500'}`}>{status}</span>
  </div>
);
