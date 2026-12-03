import React, { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Bell, Moon, Sun, Search, User, Menu, ShieldAlert, Eye, ChevronDown, Check, LogOut, LayoutDashboard, Store, Users } from 'lucide-react';

export type ViewMode = 'ADMIN' | 'BARBER_FREE' | 'BARBER_ELITE' | 'CUSTOMER';

interface LayoutProps {
  children: React.ReactNode;
  currentPath: string;
  onNavigate: (path: string) => void;
  toggleTheme: () => void;
  isDarkMode: boolean;
  isSimulating?: boolean;
  currentViewMode?: ViewMode;
  onSwitchView?: (mode: ViewMode) => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, currentPath, onNavigate, toggleTheme, isDarkMode, isSimulating, currentViewMode = 'ADMIN', onSwitchView 
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) setSidebarOpen(false);
      else setSidebarOpen(true);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Special case for Landing Page: Render full screen without layout wrapper
  if (currentPath === '/landing') {
    return <>{children}</>;
  }

  const handleSwitch = (mode: ViewMode) => {
      if (onSwitchView) onSwitchView(mode);
      setShowRoleSwitcher(false);
  };

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden font-sans text-slate-100">
      <Sidebar 
        currentPath={currentPath} 
        onNavigate={onNavigate} 
        isOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        isMobile={isMobile}
      />

      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Header */}
        <header className="h-20 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 flex items-center justify-between px-6 z-10 shadow-2xl">
          <div className="flex items-center gap-3 flex-1">
            {isMobile && (
              <button onClick={() => setSidebarOpen(true)} className="p-2 text-slate-500"><Menu size={24} /></button>
            )}
            {isSimulating ? (
               <div className="flex items-center gap-3 bg-brand-500/20 px-4 py-2 rounded-xl border border-brand-500/30 animate-pulse">
                  <ShieldAlert size={18} className="text-brand-500" />
                  <span className="text-[10px] font-black text-brand-500 uppercase tracking-widest">SİSTEM SİMÜLASYON MODU</span>
               </div>
            ) : (
              <div className="relative w-full max-w-xs hidden sm:block">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={16} />
                <input 
                  type="text" 
                  placeholder="KOMUT ARA..."
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:ring-1 focus:ring-brand-500 outline-none uppercase font-bold tracking-widest"
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            
            {/* ROLE SWITCHER - Quick Toggle for Demo */}
            <div className="relative">
                <button 
                    onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
                    className="flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-brand-500 text-slate-300 hover:text-white px-3 py-2 rounded-xl transition-all"
                    title="Görünüm Modunu Değiştir"
                >
                    <Eye size={18} className="text-brand-500" />
                    <span className="text-[10px] font-bold uppercase tracking-wide hidden md:block">Görünüm</span>
                    <ChevronDown size={14} className={`transition-transform ${showRoleSwitcher ? 'rotate-180' : ''}`} />
                </button>

                {showRoleSwitcher && (
                    <div className="absolute top-full right-0 mt-2 w-64 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                        <div className="p-3 bg-slate-950 border-b border-slate-800">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">HIZLI ROL GEÇİŞİ</p>
                        </div>
                        <div className="p-1">
                            <button 
                                onClick={() => handleSwitch('ADMIN')}
                                className={`w-full text-left px-3 py-3 rounded-lg flex items-center gap-3 text-xs font-bold uppercase tracking-wide transition-colors ${currentViewMode === 'ADMIN' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                            >
                                <LayoutDashboard size={16} /> Admin Paneli
                                {currentViewMode === 'ADMIN' && <Check size={14} className="ml-auto" />}
                            </button>
                            
                            <div className="h-px bg-slate-800 my-1 mx-2"></div>
                            
                            <button 
                                onClick={() => handleSwitch('BARBER_ELITE')}
                                className={`w-full text-left px-3 py-3 rounded-lg flex items-center gap-3 text-xs font-bold uppercase tracking-wide transition-colors ${currentViewMode === 'BARBER_ELITE' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                            >
                                <Store size={16} /> Kurumsal (Elite)
                                {currentViewMode === 'BARBER_ELITE' && <Check size={14} className="ml-auto" />}
                            </button>

                            <button 
                                onClick={() => handleSwitch('BARBER_FREE')}
                                className={`w-full text-left px-3 py-3 rounded-lg flex items-center gap-3 text-xs font-bold uppercase tracking-wide transition-colors ${currentViewMode === 'BARBER_FREE' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                            >
                                <Store size={16} /> Kurumsal (Free)
                                {currentViewMode === 'BARBER_FREE' && <Check size={14} className="ml-auto" />}
                            </button>
                            
                            <div className="h-px bg-slate-800 my-1 mx-2"></div>

                            <button 
                                onClick={() => handleSwitch('CUSTOMER')}
                                className={`w-full text-left px-3 py-3 rounded-lg flex items-center gap-3 text-xs font-bold uppercase tracking-wide transition-colors ${currentViewMode === 'CUSTOMER' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                            >
                                <Users size={16} /> Müşteri Ekranı
                                {currentViewMode === 'CUSTOMER' && <Check size={14} className="ml-auto" />}
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <button className="relative p-2 text-slate-500 hover:text-brand-500 transition-colors">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-brand-500 rounded-full border-2 border-slate-950 shadow-lg"></span>
            </button>
            <div className="h-10 w-px bg-slate-900"></div>
            <div className="flex items-center gap-4 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-black text-white group-hover:text-brand-500 transition-colors uppercase tracking-tight leading-none">Ali Yılmaz</p>
                <p className="text-[9px] uppercase tracking-[0.2em] text-slate-600 font-black mt-1">SUPER ADMIN</p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-slate-900 border border-slate-800 text-brand-500 flex items-center justify-center shadow-inner overflow-hidden group-hover:border-brand-500 transition-all">
                 <User size={22} />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto custom-scrollbar p-6 bg-[radial-gradient(circle_at_center,_rgba(249,115,22,0.03)_0%,_transparent_70%)]">
          <div className="max-w-7xl mx-auto pb-20">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};