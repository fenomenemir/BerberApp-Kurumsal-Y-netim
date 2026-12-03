import React, { useState } from 'react';
import { Truck, Plus, Phone, Search, Trash2, X, MessageCircle } from 'lucide-react';
import { MOCK_SUPPLIERS } from '../services/mockData';
import { Supplier } from '../types';

export const SuppliersPage: React.FC = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>(MOCK_SUPPLIERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [newSupplier, setNewSupplier] = useState({
    companyName: '',
    contactName: '',
    phone: '',
    category: 'GENERAL'
  });

  const handleDelete = (id: string) => {
    if(window.confirm('Bu tedarikçiyi silmek istediğinize emin misiniz?')) {
        setSuppliers(suppliers.filter(s => s.id !== id));
    }
  };

  const handleSave = () => {
      if(!newSupplier.companyName) return;
      const supplier: Supplier = {
          id: `sup_${Date.now()}`,
          ...newSupplier,
          category: newSupplier.category as any,
          balance: 0,
          lastOrderDate: new Date().toISOString().split('T')[0]
      };
      setSuppliers([supplier, ...suppliers]);
      setIsModalOpen(false);
      setNewSupplier({ companyName: '', contactName: '', phone: '', category: 'GENERAL' });
  };

  const filtered = suppliers.filter(s => s.companyName.toLowerCase().includes(searchTerm.toLowerCase()));

  const AddSupplierModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
        <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-3xl p-8 shadow-2xl relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-slate-500 hover:text-white"><X size={24}/></button>
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-brand-500/20 rounded-xl text-brand-500"><Truck size={24} /></div>
                <h3 className="text-xl font-bold text-white uppercase tracking-tight">Tedarikçi Ekle</h3>
            </div>
            <div className="space-y-4">
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Firma Adı</label>
                    <input type="text" value={newSupplier.companyName} onChange={e => setNewSupplier({...newSupplier, companyName: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">İlgili Kişi</label>
                    <input type="text" value={newSupplier.contactName} onChange={e => setNewSupplier({...newSupplier, contactName: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Telefon</label>
                    <input type="tel" value={newSupplier.phone} onChange={e => setNewSupplier({...newSupplier, phone: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Kategori</label>
                    <select value={newSupplier.category} onChange={e => setNewSupplier({...newSupplier, category: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none">
                        <option value="GENERAL">GENEL</option>
                        <option value="COSMETICS">KOZMETİK</option>
                        <option value="TEXTILE">TEKSTİL</option>
                        <option value="FURNITURE">MOBİLYA</option>
                    </select>
                </div>
                <button onClick={handleSave} className="w-full bg-brand-600 hover:bg-brand-500 text-white py-4 rounded-xl font-bold uppercase tracking-wide mt-4">Kaydet</button>
            </div>
        </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {isModalOpen && <AddSupplierModal />}
      
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-900 dark:text-white uppercase tracking-tight">Tedarikçi Yönetimi</h1>
           <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest">Malzemeci Listesi ve Bakiyeler</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-3 rounded-xl font-bold uppercase tracking-wide flex items-center gap-2 shadow-lg">
           <Plus size={18} /> Yeni Tedarikçi
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl">
         <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50">
             <div className="relative max-w-md">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                 <input 
                    type="text" 
                    placeholder="FİRMA ARA..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500" 
                 />
             </div>
         </div>
         <div className="overflow-x-auto">
             <table className="w-full text-left">
                 <thead className="bg-slate-100 dark:bg-slate-950 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                     <tr>
                         <th className="px-6 py-4">Firma</th>
                         <th className="px-6 py-4">İletişim</th>
                         <th className="px-6 py-4">Kategori</th>
                         <th className="px-6 py-4 text-right">Bakiye</th>
                         <th className="px-6 py-4 text-right">Son Sipariş</th>
                         <th className="px-6 py-4 text-right">İşlem</th>
                     </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                     {filtered.map(s => (
                         <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                             <td className="px-6 py-4">
                                 <div className="font-bold text-slate-900 dark:text-white">{s.companyName}</div>
                                 <div className="text-xs text-slate-500">{s.contactName}</div>
                             </td>
                             <td className="px-6 py-4">
                                 <div className="flex items-center gap-2">
                                     <span className="font-mono text-sm text-slate-600 dark:text-slate-300">{s.phone}</span>
                                     <button className="p-1.5 bg-green-500/10 text-green-500 rounded-lg hover:bg-green-500 hover:text-white transition-colors"><MessageCircle size={14}/></button>
                                     <button className="p-1.5 bg-blue-500/10 text-blue-500 rounded-lg hover:bg-blue-500 hover:text-white transition-colors"><Phone size={14}/></button>
                                 </div>
                             </td>
                             <td className="px-6 py-4">
                                 <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide text-slate-500">{s.category}</span>
                             </td>
                             <td className="px-6 py-4 text-right">
                                 <span className={`font-bold ${s.balance > 0 ? 'text-red-500' : 'text-green-500'}`}>
                                     ₺{s.balance.toLocaleString()}
                                 </span>
                             </td>
                             <td className="px-6 py-4 text-right text-xs font-mono text-slate-500">
                                 {s.lastOrderDate}
                             </td>
                             <td className="px-6 py-4 text-right">
                                 <button onClick={() => handleDelete(s.id)} className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors">
                                     <Trash2 size={16} />
                                 </button>
                             </td>
                         </tr>
                     ))}
                 </tbody>
             </table>
         </div>
      </div>
    </div>
  );
};