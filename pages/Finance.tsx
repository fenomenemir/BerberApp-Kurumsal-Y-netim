import React, { useState } from 'react';
import { Plus, Package, DollarSign, ShoppingBag, Trash2, X, ArrowLeft, Calendar } from 'lucide-react';
import { FinancialItem, UnitType } from '../types';

export const FinancePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'PRODUCTS' | 'EXPENSES' | 'MATERIALS'>('PRODUCTS');
  
  // Modal State
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [itemType, setItemType] = useState<1 | 2 | 3 | null>(null); // 1=Product, 2=Expense, 3=Material

  // Mock State with new Interface
  const [items, setItems] = useState<FinancialItem[]>([
    { id: '1', type: 1, name: 'Saç Spreyi', unit: 'ADET', buyingPrice: 50, sellingPrice: 100, quantity: 20, description: 'Ultra güçlü tutuş', date: '2023-10-27' },
    { id: '2', type: 3, name: 'Traş Köpüğü', unit: 'ADET', buyingPrice: 35, sellingPrice: 0, quantity: 10, description: 'Hassas ciltler için', date: '2023-10-26' },
    { id: '3', type: 2, name: 'Dükkan Kirası', unit: 'ADET', buyingPrice: 5000, sellingPrice: 0, quantity: 1, description: 'Ekim 2023', date: '2023-10-01' },
    { id: '4', type: 3, name: 'Tek Kullanımlık Havlu', unit: 'PAKET', buyingPrice: 120, sellingPrice: 0, quantity: 5, description: '100lü paket', date: '2023-10-25' },
  ]);

  // Unified Item Form State
  const [formData, setFormData] = useState({
    name: '',
    unit: 'ADET' as UnitType,
    buyingPrice: '',
    sellingPrice: '',
    quantity: '',
    description: ''
  });

  const handleDelete = (id: string) => {
    if(window.confirm('Bu kaydı silmek istediğinize emin misiniz?')) {
        setItems(items.filter(i => i.id !== id));
    }
  };

  const handleSaveItem = () => {
    if (!itemType) return;
    
    // Validate required fields
    if (!formData.name || !formData.buyingPrice) {
        alert("Lütfen zorunlu alanları doldurunuz.");
        return;
    }

    const newItem: FinancialItem = {
        id: `gen_${Date.now()}`,
        type: itemType,
        name: formData.name,
        unit: formData.unit,
        buyingPrice: parseFloat(formData.buyingPrice) || 0,
        sellingPrice: parseFloat(formData.sellingPrice) || 0,
        quantity: parseFloat(formData.quantity) || 0,
        description: formData.description,
        date: new Date().toISOString().split('T')[0]
    };
    setItems([newItem, ...items]);
    setIsAddItemOpen(false);
    setItemType(null);
    setFormData({ name: '', unit: 'ADET', buyingPrice: '', sellingPrice: '', quantity: '', description: '' });
  };

  const openModal = (type: 1 | 2 | 3) => {
      setItemType(type);
      setIsAddItemOpen(true);
      setFormData({ name: '', unit: 'ADET', buyingPrice: '', sellingPrice: '', quantity: '', description: '' });
  };

  const filteredItems = items.filter(i => {
      if (activeTab === 'PRODUCTS') return i.type === 1;
      if (activeTab === 'EXPENSES') return i.type === 2;
      return i.type === 3;
  });

  const getTypeName = (type: 1 | 2 | 3) => {
      if (type === 1) return 'ÜRÜN';
      if (type === 2) return 'MASRAF';
      return 'MALZEME';
  };

  // Unified Modal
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
                                {itemType === 1 ? 'Ürün Adı' : itemType === 2 ? 'Masraf Başlığı' : 'Malzeme Adı'} <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                value={formData.name} 
                                onChange={e => setFormData({...formData, name: e.target.value})}
                                placeholder={itemType === 1 ? 'Örn: Saç Spreyi' : itemType === 2 ? 'Örn: Kira, Fatura' : 'Örn: Havlu'}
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
                            <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Miktar</label>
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
                            <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">
                                Alış Fiyatı (TL) <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="number" 
                                placeholder="0.00" 
                                value={formData.buyingPrice}
                                onChange={e => setFormData({...formData, buyingPrice: e.target.value})}
                                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none font-bold text-lg" 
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
                         <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Açıklama / Not</label>
                         <textarea 
                            rows={3} 
                            value={formData.description}
                            onChange={e => setFormData({...formData, description: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
                        ></textarea>
                    </div>

                    <button onClick={handleSaveItem} className="w-full bg-brand-600 hover:bg-brand-500 text-white py-4 rounded-xl font-bold uppercase tracking-wide mt-4 shadow-lg shadow-brand-600/20">
                        Kaydet ve Kapat
                    </button>
            </div>
        </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {isAddItemOpen && <AddItemModal />}

      <div className="flex flex-col md:flex-row justify-between items-end bg-white/50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white uppercase tracking-tight">Finansal Yönetim</h1>
          <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest">Envanter ve Nakit Akışı.</p>
        </div>
        
        <div className="flex gap-3">
           <button 
             onClick={() => openModal(1)}
             className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg transition-all flex items-center gap-2"
           >
             <ShoppingBag size={16} /> ÜRÜN EKLE
           </button>
           <button 
             onClick={() => openModal(2)}
             className="bg-red-600 hover:bg-red-500 text-white px-5 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg transition-all flex items-center gap-2"
           >
             <DollarSign size={16} /> MASRAF EKLE
           </button>
           <button 
             onClick={() => openModal(3)}
             className="bg-brand-600 hover:bg-brand-500 text-white px-5 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg transition-all flex items-center gap-2"
           >
             <Package size={16} /> MALZEME EKLE
           </button>
        </div>
      </div>

      <div className="flex gap-4 p-1.5 bg-slate-200 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-xl w-fit shadow-inner">
          <button 
            onClick={() => setActiveTab('PRODUCTS')}
            className={`px-6 py-2.5 text-[10px] font-bold tracking-widest uppercase rounded-lg transition-all ${activeTab === 'PRODUCTS' ? 'bg-white dark:bg-slate-800 text-brand-600 shadow-md border border-slate-200 dark:border-slate-700' : 'text-slate-500 hover:text-slate-900'}`}
          >
            ÜRÜNLER
          </button>
          <button 
            onClick={() => setActiveTab('EXPENSES')}
            className={`px-6 py-2.5 text-[10px] font-bold tracking-widest uppercase rounded-lg transition-all ${activeTab === 'EXPENSES' ? 'bg-white dark:bg-slate-800 text-brand-600 shadow-md border border-slate-200 dark:border-slate-700' : 'text-slate-500 hover:text-slate-900'}`}
          >
            MASRAFLAR
          </button>
          <button 
            onClick={() => setActiveTab('MATERIALS')}
            className={`px-6 py-2.5 text-[10px] font-bold tracking-widest uppercase rounded-lg transition-all ${activeTab === 'MATERIALS' ? 'bg-white dark:bg-slate-800 text-brand-600 shadow-md border border-slate-200 dark:border-slate-700' : 'text-slate-500 hover:text-slate-900'}`}
          >
            MALZEMELER
          </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-300 dark:border-slate-700 shadow-2xl overflow-hidden font-medium">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
            <thead className="bg-slate-100 dark:bg-slate-900/50 text-[10px] uppercase font-bold tracking-widest text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="px-6 py-5">#</th>
                <th className="px-6 py-5">
                    {activeTab === 'PRODUCTS' ? 'Ürün Adı' : activeTab === 'EXPENSES' ? 'Masraf Başlığı' : 'Malzeme Adı'}
                </th>
                <th className="px-6 py-5">Açıklama</th>
                <th className="px-6 py-5">Miktar / Birim</th>
                <th className="px-6 py-5 text-right">Alış Fiyatı</th>
                <th className="px-6 py-5 text-right">Satış Fiyatı</th>
                <th className="px-6 py-5 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {filteredItems.map((item, index) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-5 text-slate-300 font-mono text-xs">{index+1}</td>
                  <td className="px-6 py-5">
                      <div className="font-bold text-slate-900 dark:text-white uppercase tracking-tight">{item.name}</div>
                  </td>
                  <td className="px-6 py-5 text-xs text-slate-500">
                      {item.description || '-'}
                  </td>
                  <td className="px-6 py-5">
                      <span className="font-bold text-slate-900 dark:text-white">{item.quantity}</span>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">{item.unit}</span>
                  </td>
                  <td className="px-6 py-5 text-right text-xs font-bold text-red-500">
                      ₺{item.buyingPrice.toLocaleString()}
                  </td>
                  <td className="px-6 py-5 text-right text-xs font-bold text-green-500">
                      {item.sellingPrice > 0 ? `₺${item.sellingPrice.toLocaleString()}` : '-'}
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button onClick={() => handleDelete(item.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={16}/></button>
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                  <tr>
                      <td colSpan={7} className="text-center py-8 text-slate-500 text-xs uppercase tracking-widest">Kayıt Bulunamadı</td>
                  </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
