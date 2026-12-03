import React, { useState, useRef } from 'react';
import { MOCK_USERS, MOCK_TRANSACTIONS } from '../services/mockData';
import { 
  Search, Eye, ArrowLeft, Receipt, Scissors, Trash2,
  CheckCircle2, Zap, User as UserIcon, Plus, X, Lock, Unlock,
  CreditCard, Wallet, Banknote, Camera, Megaphone, Percent, Gift
} from 'lucide-react';
import { User, UserRole, Transaction } from '../types';

const STATUS_LABELS: Record<string, string> = {
  ACTIVE: 'Aktif',
  SUSPENDED: 'Askıda',
  PENDING: 'Bekliyor',
};

const LICENSE_PACKAGES = [
  { id: 'FREE', name: 'BAŞLANGIÇ', usd: '7.5', try: '349', features: ['Temel Randevu', 'Müşteri Kaydı', '1 Personel'] },
  { id: 'PRO', name: 'PRO PAKET', usd: '15', try: '649', features: ['SMS Hatırlatma', 'Stok Takibi', '5 Personel'] },
  { id: 'PREMIUM', name: 'PREMIUM', usd: '20', try: '875', features: ['Çoklu Şube', 'AI Analiz', 'Sınırsız Personel'] },
  { id: 'ELITE', name: 'ELITE PAKET', usd: '22.5', try: '979', features: ['Tam Otomasyon', 'Sınırsız SMS', 'VIP Destek'] },
];

// Helper to determine plan hierarchy
const PLAN_ORDER = ['FREE', 'PRO', 'PREMIUM', 'ELITE'];

interface UsersPageProps {
  onSimulate: (user: User) => void;
}

export const UsersPage: React.FC<UsersPageProps> = ({ onSimulate }) => {
  const [view, setView] = useState<'LIST' | 'DETAIL'>('LIST');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [searchTerm, setSearchTerm] = useState('');

  // Add User State
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [newUser, setNewUser] = useState({ fullName: '', companyName: '', email: '', phone: '', city: '' });

  // Payment Modal State
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('');
  
  // Security State
  const [isDeleteLocked, setIsDeleteLocked] = useState(true);

  // File Upload Ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredUsers = users.filter(user => 
    user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const userTransactions = transactions.filter(t => t.userId === selectedUser?.id);
  // Sort transactions by date descending
  userTransactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const balance = userTransactions.reduce((acc, t) => t.type === 'DEBT' ? acc + t.amount : acc - t.amount, 0);

  const handleOpenDetail = (user: User) => {
    setSelectedUser(user);
    setView('DETAIL');
    setIsDeleteLocked(true); // Always lock delete when opening detail
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    const createdUser: User = {
      id: `u_${Date.now()}`,
      ...newUser,
      role: UserRole.ADMIN,
      status: 'ACTIVE',
      lastLogin: new Date().toISOString(),
      subscriptionPlan: 'FREE', // Default to FREE
      agreementDate: new Date().toISOString().split('T')[0],
      nextPaymentDate: new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0]
    };
    
    setUsers([createdUser, ...users]);
    setIsAddUserOpen(false);
    setNewUser({ fullName: '', companyName: '', email: '', phone: '', city: '' });
    
    // Auto open detail to select package
    handleOpenDetail(createdUser);
  };

  const handleDeleteTransaction = (id: string) => {
    if (isDeleteLocked) return;
    if(window.confirm('FİNANSAL VERİ SİLİNECEK. EMİN MİSİNİZ?')) {
      setTransactions(transactions.filter(t => t.id !== id));
    }
  };

  const handleCreatePayment = (method: 'CASH' | 'CARD') => {
    if (!selectedUser || !paymentAmount) return;
    
    const amount = parseFloat(paymentAmount);
    if (isNaN(amount) || amount <= 0) {
        alert("Lütfen geçerli bir tutar giriniz.");
        return;
    }

    const newTx: Transaction = {
        id: `pay_${Date.now()}`,
        userId: selectedUser.id,
        type: 'PAYMENT',
        amount: amount,
        description: method === 'CASH' ? 'NAKİT TAHSİLAT' : 'KREDİ KARTI TAHSİLAT',
        date: new Date().toISOString().split('T')[0],
        category: 'TAHSİLAT'
    };

    setTransactions([newTx, ...transactions]);
    setIsPaymentModalOpen(false);
    setPaymentAmount('');
  };

  const handleApplyLicense = (pkg: any) => {
    if (!selectedUser) return;
    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      userId: selectedUser.id,
      type: 'DEBT',
      amount: parseFloat(pkg.try),
      description: `LİSANS YÜKSELTME: ${pkg.name} ($${pkg.usd})`,
      date: new Date().toISOString().split('T')[0],
      category: 'LİSANS'
    };
    setTransactions([newTx, ...transactions]);
    const updatedUsers = users.map(u => u.id === selectedUser.id ? { ...u, subscriptionPlan: pkg.id as any } : u);
    setUsers(updatedUsers);
    setSelectedUser({ ...selectedUser, subscriptionPlan: pkg.id as any });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && selectedUser) {
        const reader = new FileReader();
        reader.onloadend = () => {
            const result = reader.result as string;
            // Update selected user locally and in the main list
            const updatedUser = { ...selectedUser, avatarUrl: result };
            setSelectedUser(updatedUser);
            setUsers(users.map(u => u.id === selectedUser.id ? updatedUser : u));
        };
        reader.readAsDataURL(file);
    }
  };

  // Add User Modal
  if (isAddUserOpen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
        <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-3xl p-8 shadow-2xl relative">
          <button onClick={() => setIsAddUserOpen(false)} className="absolute top-6 right-6 text-slate-500 hover:text-white"><X size={24}/></button>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-brand-500/20 rounded-xl text-brand-500"><Plus size={24} /></div>
            <h2 className="text-2xl font-bold text-white uppercase">Yeni İşletme Kaydı</h2>
          </div>
          <form onSubmit={handleCreateUser} className="space-y-4">
            <div className="space-y-2">
               <label className="text-xs font-bold text-slate-400 uppercase ml-1">İşletme Adı</label>
               <input required type="text" placeholder="Örn: Makas Show" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" value={newUser.companyName} onChange={e => setNewUser({...newUser, companyName: e.target.value})} />
            </div>
            <div className="space-y-2">
               <label className="text-xs font-bold text-slate-400 uppercase ml-1">Yetkili Adı</label>
               <input required type="text" placeholder="Ad Soyad" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" value={newUser.fullName} onChange={e => setNewUser({...newUser, fullName: e.target.value})} />
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase ml-1">Telefon</label>
                  <input required type="tel" placeholder="0555..." className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" value={newUser.phone} onChange={e => setNewUser({...newUser, phone: e.target.value})} />
               </div>
               <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase ml-1">Şehir</label>
                  <input required type="text" placeholder="İstanbul" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" value={newUser.city} onChange={e => setNewUser({...newUser, city: e.target.value})} />
               </div>
            </div>
            <div className="space-y-2">
               <label className="text-xs font-bold text-slate-400 uppercase ml-1">E-Posta</label>
               <input required type="email" placeholder="mail@ornek.com" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} />
            </div>
            <button type="submit" className="w-full bg-brand-600 hover:bg-brand-500 text-white py-4 rounded-xl font-bold uppercase tracking-wide mt-4 shadow-lg shadow-brand-600/20 transition-all">
              Kaydı Tamamla ve Paketi Seç
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Payment Modal
  const PaymentModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
        <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-3xl p-8 shadow-2xl relative">
            <button onClick={() => setIsPaymentModalOpen(false)} className="absolute top-6 right-6 text-slate-500 hover:text-white"><X size={24}/></button>
            
            <div className="text-center mb-8">
                <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Banknote size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white uppercase tracking-tight">Tahsilat Girişi</h3>
                <p className="text-slate-400 text-xs mt-2">Cari bakiyeden düşülecek tutarı giriniz.</p>
            </div>

            <div className="space-y-6">
                <div>
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1 mb-2 block">Tahsilat Tutarı (TL)</label>
                    <input 
                        type="number" 
                        autoFocus
                        placeholder="0.00" 
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-3xl font-bold text-white text-center focus:ring-2 focus:ring-green-500 outline-none" 
                        value={paymentAmount} 
                        onChange={e => setPaymentAmount(e.target.value)} 
                    />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                    <button 
                        onClick={() => handleCreatePayment('CASH')}
                        className="flex flex-col items-center justify-center gap-2 p-4 bg-slate-800 hover:bg-green-600 hover:text-white rounded-2xl border border-slate-700 transition-all group"
                    >
                        <Wallet size={24} className="text-slate-400 group-hover:text-white" />
                        <span className="text-xs font-bold uppercase tracking-wide">NAKİT</span>
                    </button>
                    <button 
                        onClick={() => handleCreatePayment('CARD')}
                        className="flex flex-col items-center justify-center gap-2 p-4 bg-slate-800 hover:bg-brand-500 hover:text-white rounded-2xl border border-slate-700 transition-all group"
                    >
                        <CreditCard size={24} className="text-slate-400 group-hover:text-white" />
                        <span className="text-xs font-bold uppercase tracking-wide">K. KARTI</span>
                    </button>
                </div>
            </div>
        </div>
    </div>
  );

  if (view === 'LIST') {
    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
           <div className="flex items-center gap-5">
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl shadow-brand-500/30 orange-glow group hover:scale-105 transition-transform duration-300">
                  <Scissors className="text-brand-500 group-hover:text-white transition-colors" size={36} strokeWidth={1.5} />
              </div>
              <div>
                  <h1 className="text-3xl font-black text-white uppercase tracking-tighter leading-none drop-shadow-md">
                    BERBER<span className="text-brand-500">APP</span>
                  </h1>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.25em] mt-1 border-t border-slate-800/50 pt-1">Üye İşletme Yönetimi</p>
              </div>
           </div>
           
           <button 
             onClick={() => setIsAddUserOpen(true)}
             className="bg-white text-slate-900 hover:bg-brand-500 hover:text-white px-6 py-3 rounded-xl font-bold uppercase tracking-wide transition-all shadow-lg flex items-center gap-2"
           >
             <Plus size={20} /> Yeni Kullanıcı Ekle
           </button>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
           <div className="p-6 bg-slate-950/50 border-b border-slate-800 flex justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                 <input 
                  type="text" 
                  placeholder="İŞLETME ARA..." 
                  className="w-full pl-12 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold uppercase tracking-wide text-white focus:ring-2 focus:ring-brand-500 outline-none placeholder:text-slate-600"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                 />
              </div>
           </div>
           <div className="overflow-x-auto">
              <table className="w-full text-left text-xs uppercase font-bold tracking-tight">
                 <thead className="bg-slate-950 text-slate-500 text-[10px] tracking-widest border-b border-slate-800">
                    <tr>
                       <th className="px-8 py-5">#</th>
                       <th className="px-8 py-5">İşletme</th>
                       <th className="px-8 py-5">Paket</th>
                       <th className="px-8 py-5">Durum</th>
                       <th className="px-8 py-5 text-right">İşlem</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-800">
                    {filteredUsers.map((user, index) => (
                       <tr key={user.id} className="hover:bg-slate-950 transition-colors group">
                          <td className="px-8 py-5 text-slate-600 font-mono">{index + 1}</td>
                          <td className="px-8 py-5">
                             <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center italic text-brand-500 border border-slate-700 font-bold text-lg overflow-hidden">
                                   {user.avatarUrl ? <img src={user.avatarUrl} alt="" className="w-full h-full object-cover"/> : user.companyName[0]}
                                </div>
                                <div>
                                   <div className="text-white text-sm font-bold">{user.companyName}</div>
                                   <div className="text-slate-500 text-[10px] tracking-wide font-medium">{user.fullName}</div>
                                </div>
                             </div>
                          </td>
                          <td className="px-8 py-5">
                             <span className="bg-brand-500/10 text-brand-500 border border-brand-500/20 px-3 py-1 rounded-lg text-[10px] font-bold">{user.subscriptionPlan}</span>
                          </td>
                          <td className="px-8 py-5">
                             <span className={`px-3 py-1 rounded-lg text-[10px] font-bold ${user.status === 'ACTIVE' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>{STATUS_LABELS[user.status]}</span>
                          </td>
                          <td className="px-8 py-5 text-right">
                             <button onClick={() => handleOpenDetail(user)} className="bg-slate-800 text-white px-4 py-2 rounded-xl hover:bg-brand-500 transition-all text-[10px] font-bold">YÖNET</button>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>
      </div>
    );
  }

  // --- DETAIL VIEW ---
  const currentPlanIndex = PLAN_ORDER.indexOf(selectedUser?.subscriptionPlan || 'FREE');

  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-500">
      {isPaymentModalOpen && <PaymentModal />}
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
           <button onClick={() => setView('LIST')} className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-brand-500 transition-colors"><ArrowLeft size={20}/></button>
           
           {/* Profile Picture Upload Section */}
           <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-slate-700 group-hover:border-brand-500 transition-colors bg-slate-800 flex items-center justify-center">
                  {selectedUser?.avatarUrl ? (
                      <img src={selectedUser.avatarUrl} className="w-full h-full object-cover" alt="Profile" />
                  ) : (
                      <UserIcon size={24} className="text-slate-500"/>
                  )}
              </div>
              <div className="absolute -bottom-1 -right-1 bg-brand-500 text-white p-1 rounded-full border-2 border-slate-900">
                  <Camera size={10} />
              </div>
              <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*"
                  onChange={handleImageUpload}
              />
           </div>

           <div>
             <h1 className="text-3xl font-bold text-white uppercase tracking-tight">{selectedUser?.companyName}</h1>
             <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{selectedUser?.city} • {selectedUser?.fullName}</p>
           </div>
        </div>
        <button 
          onClick={() => selectedUser && onSimulate(selectedUser)}
          className="bg-brand-500 text-white px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest shadow-xl orange-glow hover:bg-white hover:text-brand-500 transition-all flex items-center gap-3"
        >
          <UserIcon size={18} /> İŞLETME GÖRÜNÜMÜNE GEÇ
        </button>
      </div>

      {/* Campaigns & Announcements Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-[2rem] p-8 relative overflow-hidden shadow-xl">
         <div className="flex justify-between items-center mb-6">
             <h3 className="font-bold text-sm uppercase tracking-widest flex items-center gap-3 text-white">
                 <Megaphone size={20} className="text-brand-500"/> KAMPANYA & DUYURULAR
             </h3>
             <button className="bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wide transition-colors flex items-center gap-2">
                 <Plus size={14} /> YENİ OLUŞTUR
             </button>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {/* Mock Active Campaign */}
             <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex items-start gap-4 hover:border-brand-500 transition-colors group">
                 <div className="p-3 bg-green-500/10 text-green-500 rounded-xl group-hover:bg-green-500 group-hover:text-white transition-colors">
                     <Percent size={20} />
                 </div>
                 <div>
                     <h4 className="text-white font-bold text-sm uppercase">YAZ İNDİRİMİ FIRSATI</h4>
                     <p className="text-slate-500 text-xs mt-1">Tüm saç ve sakal hizmetlerinde %20 indirim.</p>
                     <span className="inline-block mt-2 px-2 py-0.5 bg-green-500/20 text-green-500 text-[9px] font-bold rounded uppercase">AKTİF</span>
                 </div>
             </div>
             
             {/* Mock Passive Campaign */}
             <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex items-start gap-4 opacity-70 hover:opacity-100 transition-opacity">
                  <div className="p-3 bg-slate-800 text-slate-500 rounded-xl">
                     <Gift size={20} />
                 </div>
                 <div>
                     <h4 className="text-slate-400 font-bold text-sm uppercase">SADAKAT PROGRAMI</h4>
                     <p className="text-slate-600 text-xs mt-1">5 tıraş olan müşteriye 1 cilt bakımı hediye.</p>
                     <span className="inline-block mt-2 px-2 py-0.5 bg-slate-800 text-slate-500 text-[9px] font-bold rounded uppercase">PASİF</span>
                 </div>
             </div>
         </div>
      </div>

      <div className="bg-slate-900 border-2 border-brand-500 rounded-[2rem] overflow-hidden">
         <div className="p-8 bg-brand-500 text-white flex justify-between items-center">
            <h3 className="font-bold text-sm uppercase tracking-widest flex items-center gap-3"><Zap size={20}/> PAKET & ÖDEME SİSTEMİ</h3>
            <span className="bg-white/20 border border-white/30 px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest">AKTİF: {selectedUser?.subscriptionPlan}</span>
         </div>
         <div className="p-8 grid grid-cols-1 md:grid-cols-4 gap-6">
            {LICENSE_PACKAGES.map((pkg) => {
               const pkgIndex = PLAN_ORDER.indexOf(pkg.id);
               const isCurrent = pkgIndex === currentPlanIndex;
               const isLower = pkgIndex < currentPlanIndex;
               const isHigher = pkgIndex > currentPlanIndex;

               return (
                 <div key={pkg.id} className={`
                    p-6 rounded-3xl border-2 transition-all flex flex-col justify-between relative overflow-hidden
                    ${isCurrent ? 'border-brand-500 bg-brand-500/10 scale-105 shadow-xl z-10' : ''}
                    ${isLower ? 'border-slate-800 bg-slate-900/50 opacity-60 grayscale' : ''}
                    ${isHigher ? 'border-slate-700 bg-slate-900 hover:border-slate-500' : ''}
                 `}>
                    {isCurrent && <div className="absolute top-0 right-0 bg-brand-500 text-white text-[9px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-widest">MEVCUT</div>}
                    
                    <div>
                       <h4 className={`font-bold text-xl mb-1 uppercase tracking-tight ${isLower ? 'text-slate-500' : 'text-white'}`}>{pkg.name}</h4>
                       <div className="flex items-baseline gap-1 mb-6">
                          <span className={`text-2xl font-bold ${isLower ? 'text-slate-600' : 'text-white'}`}>${pkg.usd}</span>
                          <span className={`text-[10px] font-medium ${isLower ? 'text-slate-600' : 'text-brand-500'}`}>({pkg.try} TL)</span>
                       </div>
                       <div className="space-y-2 mb-8">
                          {pkg.features.map((f, i) => (
                             <div key={i} className={`text-[10px] flex items-center gap-2 ${isLower ? 'text-slate-600' : 'text-slate-400'}`}>
                                <CheckCircle2 size={12} className={isLower ? 'text-slate-700' : 'text-brand-500'}/> {f}
                             </div>
                          ))}
                       </div>
                    </div>

                    <button 
                      onClick={() => handleApplyLicense(pkg)}
                      disabled={isCurrent || isLower}
                      className={`
                        w-full py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all
                        ${isCurrent ? 'bg-slate-800 text-brand-500 cursor-default' : ''}
                        ${isLower ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700' : ''}
                        ${isHigher ? 'bg-white text-brand-500 hover:bg-brand-500 hover:text-white shadow-lg' : ''}
                      `}
                    >
                       {isCurrent ? 'KULLANILIYOR' : isLower ? 'DÜŞÜK PAKET' : 'PAKETİ YÜKSELT'}
                    </button>
                 </div>
               );
            })}
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="bg-slate-950 border border-slate-800 p-8 rounded-3xl flex flex-col justify-between">
            <div>
               <p className="text-[10px] font-bold text-slate-500 tracking-widest uppercase mb-2">GÜNCEL BORÇ DURUMU</p>
               <h3 className={`text-5xl font-bold tracking-tighter ${balance > 0 ? 'text-red-500' : 'text-green-500'}`}>₺{balance.toLocaleString()}</h3>
            </div>
            <button 
               onClick={() => setIsPaymentModalOpen(true)}
               className="w-full mt-8 bg-green-600 hover:bg-green-500 text-white py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl shadow-green-600/20 transition-all flex items-center justify-center gap-2"
            >
               <Banknote size={16} /> TAHSİLAT GİRİŞİ YAP
            </button>
         </div>
         <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
            <div className="p-6 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
               <div className="font-bold text-[10px] text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Receipt size={18} className="text-brand-500"/> FİNANSAL GEÇMİŞ
               </div>
               <button 
                  onClick={() => setIsDeleteLocked(!isDeleteLocked)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all border ${isDeleteLocked ? 'bg-slate-900 text-slate-500 border-slate-800' : 'bg-red-900/20 text-red-500 border-red-500/50'}`}
                  title={isDeleteLocked ? "Silme Korumasını Kaldır" : "Silme Korumasını Aktif Et"}
               >
                  {isDeleteLocked ? <Lock size={14} /> : <Unlock size={14} />}
                  <span className="text-[9px] font-bold uppercase tracking-widest">{isDeleteLocked ? 'SİLME KİLİTLİ' : 'SİLME AÇIK'}</span>
               </button>
            </div>
            <div className="max-h-[300px] overflow-auto custom-scrollbar">
               <table className="w-full text-xs text-left">
                  <thead className="bg-slate-950/50 text-slate-600 text-[9px] font-bold uppercase sticky top-0">
                     <tr>
                        <th className="p-5">TARİH</th>
                        <th className="p-5">AÇIKLAMA</th>
                        <th className="p-5 text-right">TUTAR</th>
                        <th className="p-5 text-right">EYLEM</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 font-bold">
                     {userTransactions.map(t => (
                        <tr key={t.id} className="hover:bg-slate-950/50 transition-colors">
                           <td className="p-5 text-slate-500 font-mono">{t.date}</td>
                           <td className="p-5 text-white uppercase text-xs tracking-wide">
                              {t.type === 'PAYMENT' ? (
                                 <div className="flex items-center gap-2">
                                    <div className="p-1 bg-green-500/10 rounded-md">
                                        {t.description.includes('NAKİT') ? <Wallet size={12} className="text-green-500"/> : <CreditCard size={12} className="text-green-500"/>}
                                    </div>
                                    {t.description}
                                 </div>
                              ) : (
                                 t.description
                              )}
                           </td>
                           <td className={`p-5 text-right text-lg ${t.type === 'DEBT' ? 'text-red-500' : 'text-green-500'}`}>{t.type === 'DEBT' ? '-' : '+'} ₺{t.amount.toLocaleString()}</td>
                           <td className="p-5 text-right">
                              <button 
                                 onClick={() => handleDeleteTransaction(t.id)} 
                                 disabled={isDeleteLocked}
                                 className={`p-2 rounded-lg transition-all ${isDeleteLocked ? 'text-slate-700 cursor-not-allowed opacity-50' : 'text-red-500 hover:bg-red-500/10'}`}
                              >
                                 <Trash2 size={16}/>
                              </button>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>
      </div>
    </div>
  );
};