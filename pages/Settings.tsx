import React, { useState } from 'react';
import { ThemeColor } from '../types';
import { Palette, Shield, Server, RefreshCw, Save, UserCheck } from 'lucide-react';

interface SettingsProps {
  currentTheme: ThemeColor;
  onChangeTheme: (theme: ThemeColor) => void;
}

export const SettingsPage: React.FC<SettingsProps> = ({ currentTheme, onChangeTheme }) => {
  // System Settings State
  const [settings, setSettings] = useState({
    otpLimit: 5,
    maintenanceMode: false,
    requireUpdate: false,
    requireCustomerActivation: true, // Default to true as per request logic hint
    apiVersion: 'v1.4.2'
  });

  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    // Simulate API call
    setTimeout(() => {
      setSaving(false);
    }, 1000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Sistem Ayarları</h1>
           <p className="text-slate-500 dark:text-slate-400 text-sm">Uygulama görünümü ve genel yapılandırma.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={saving}
          className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-all flex items-center gap-2 disabled:opacity-70"
        >
          {saving ? <RefreshCw className="animate-spin" size={16} /> : <Save size={16} />}
          {saving ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Appearance Settings */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white font-semibold pb-4 border-b border-slate-100 dark:border-slate-700">
            <Palette size={20} className="text-brand-500" />
            <h3>Görünüm & Tema</h3>
          </div>
          
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
              Yönetici Paneli Renk Teması
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Green Theme */}
              <button 
                onClick={() => onChangeTheme('green')}
                className={`
                  relative p-3 rounded-lg border-2 transition-all flex flex-col items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700/50
                  ${currentTheme === 'green' ? 'border-green-500 bg-green-50/50 dark:bg-green-900/10' : 'border-slate-200 dark:border-slate-700'}
                `}
              >
                <div className="w-full h-8 bg-green-500 rounded-md shadow-sm"></div>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Kurumsal Yeşil</span>
                {currentTheme === 'green' && <div className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full"></div>}
              </button>

              {/* Orange Theme */}
              <button 
                 onClick={() => onChangeTheme('orange')}
                 className={`
                  relative p-3 rounded-lg border-2 transition-all flex flex-col items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700/50
                  ${currentTheme === 'orange' ? 'border-orange-500 bg-orange-50/50 dark:bg-orange-900/10' : 'border-slate-200 dark:border-slate-700'}
                `}
              >
                <div className="w-full h-8 bg-orange-500 rounded-md shadow-sm"></div>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Enerjik Turuncu</span>
                {currentTheme === 'orange' && <div className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full"></div>}
              </button>

              {/* Blue Theme */}
              <button 
                 onClick={() => onChangeTheme('blue')}
                 className={`
                  relative p-3 rounded-lg border-2 transition-all flex flex-col items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700/50
                  ${currentTheme === 'blue' ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-900/10' : 'border-slate-200 dark:border-slate-700'}
                `}
              >
                <div className="w-full h-8 bg-sky-500 rounded-md shadow-sm"></div>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Mavi / Gri</span>
                {currentTheme === 'blue' && <div className="absolute top-2 right-2 w-2 h-2 bg-sky-500 rounded-full"></div>}
              </button>

              {/* Slate Theme */}
              <button 
                 onClick={() => onChangeTheme('slate')}
                 className={`
                  relative p-3 rounded-lg border-2 transition-all flex flex-col items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700/50
                  ${currentTheme === 'slate' ? 'border-slate-500 bg-slate-50/50 dark:bg-slate-900/10' : 'border-slate-200 dark:border-slate-700'}
                `}
              >
                <div className="w-full h-8 bg-slate-500 rounded-md shadow-sm"></div>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Buz Mavisi</span>
                {currentTheme === 'slate' && <div className="absolute top-2 right-2 w-2 h-2 bg-slate-500 rounded-full"></div>}
              </button>

              {/* Zinc Theme */}
              <button 
                 onClick={() => onChangeTheme('zinc')}
                 className={`
                  relative p-3 rounded-lg border-2 transition-all flex flex-col items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700/50
                  ${currentTheme === 'zinc' ? 'border-zinc-500 bg-zinc-50/50 dark:bg-zinc-900/10' : 'border-slate-200 dark:border-slate-700'}
                `}
              >
                <div className="w-full h-8 bg-zinc-500 rounded-md shadow-sm"></div>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Koyu Gri</span>
                {currentTheme === 'zinc' && <div className="absolute top-2 right-2 w-2 h-2 bg-zinc-500 rounded-full"></div>}
              </button>
            </div>
          </div>
        </div>

        {/* Security & System Settings */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white font-semibold pb-4 border-b border-slate-100 dark:border-slate-700">
              <Shield size={20} className="text-brand-500" />
              <h3>Güvenlik Kısıtlamaları</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Günlük OTP Deneme Limiti</span>
                  <span className="text-brand-600">{settings.otpLimit}</span>
                </label>
                <input 
                  type="range" 
                  min="3" max="10" 
                  value={settings.otpLimit} 
                  onChange={(e) => setSettings({...settings, otpLimit: parseInt(e.target.value)})}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-500"
                />
              </div>
              
              {/* Customer Activation Toggle */}
              <div className="flex items-center justify-between py-2 border-t border-slate-100 dark:border-slate-700 mt-4 pt-4">
                <div>
                   <span className="block text-sm font-medium text-slate-900 dark:text-white flex items-center gap-2">
                       <UserCheck size={16} className="text-brand-500"/> Yeni Müşteri Aktivasyon Onayı
                   </span>
                   <span className="text-xs text-slate-500">Müşteri kayıtlarında ve şifre sıfırlamada yönetici onayı iste.</span>
                </div>
                <button 
                  onClick={() => setSettings({...settings, requireCustomerActivation: !settings.requireCustomerActivation})}
                  className={`w-11 h-6 rounded-full relative transition-colors ${settings.requireCustomerActivation ? 'bg-brand-500' : 'bg-slate-200 dark:bg-slate-700'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.requireCustomerActivation ? 'right-1' : 'left-1'}`}></div>
                </button>
              </div>

              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-slate-600 dark:text-slate-400">Yurt dışı IP engelleme</span>
                <div className="w-11 h-6 bg-brand-500 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white font-semibold pb-4 border-b border-slate-100 dark:border-slate-700">
              <Server size={20} className="text-brand-500" />
              <h3>Bakım & Versiyon</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                   <span className="block text-sm font-medium text-slate-900 dark:text-white">Bakım Modu</span>
                   <span className="text-xs text-slate-500">Kullanıcı girişlerini geçici olarak kapatır.</span>
                </div>
                 <button 
                  onClick={() => setSettings({...settings, maintenanceMode: !settings.maintenanceMode})}
                  className={`w-11 h-6 rounded-full relative transition-colors ${settings.maintenanceMode ? 'bg-brand-500' : 'bg-slate-200 dark:bg-slate-700'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.maintenanceMode ? 'right-1' : 'left-1'}`}></div>
                </button>
              </div>

               <div className="flex items-center justify-between pt-2">
                <div>
                   <span className="block text-sm font-medium text-slate-900 dark:text-white">Zorunlu Güncelleme</span>
                   <span className="text-xs text-slate-500">Eski versiyonları engeller.</span>
                </div>
                 <button 
                  onClick={() => setSettings({...settings, requireUpdate: !settings.requireUpdate})}
                  className={`w-11 h-6 rounded-full relative transition-colors ${settings.requireUpdate ? 'bg-brand-500' : 'bg-slate-200 dark:bg-slate-700'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.requireUpdate ? 'right-1' : 'left-1'}`}></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
