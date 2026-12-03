import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  ShieldAlert, 
  Ticket, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  PieChart,
  Scissors,
  Menu,
  MessageCircle,
  Phone,
  HelpCircle,
  X,
  Package,
  DollarSign,
  ShoppingBag,
  Truck,
  BarChart3,
  CalendarCheck,
  TrendingUp,
  UserCheck
} from 'lucide-react';
import { NavItem, UserRole } from '../types';

interface SidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
  isMobile: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Özet', path: '/', icon: <LayoutDashboard size={20} />, allowedRoles: [UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.ANALYST] },
  { label: 'Kullanıcılar', path: '/users', icon: <Users size={20} />, allowedRoles: [UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.SUPPORT] },
  { label: 'Tedarikçiler', path: '/suppliers', icon: <Truck size={20} />, allowedRoles: [UserRole.SUPER_ADMIN, UserRole.FINANCE] },
  { 
    label: 'Finans', 
    path: '/finance', 
    icon: <PieChart size={20} />, 
    allowedRoles: [UserRole.SUPER_ADMIN, UserRole.FINANCE],
    subItems: [
      { label: 'Ürün Yönetimi', path: '/finance?tab=PRODUCTS', icon: <ShoppingBag size={14} /> },
      { label: 'Giderler', path: '/finance?tab=EXPENSES', icon: <DollarSign size={14} /> },
      { label: 'Malzeme Depo', path: '/finance?tab=MATERIALS', icon: <Package size={14} /> }
    ]
  },
  { 
    label: 'Raporlama', 
    path: '/reports', 
    icon: <BarChart3 size={20} />, 
    allowedRoles: [UserRole.SUPER_ADMIN, UserRole.ADMIN],
    subItems: [
        { label: 'Gün Sonu', path: '/reports?tab=EOD', icon: <CalendarCheck size={14} /> },
        { label: 'Ciro Analizi', path: '/reports?tab=REVENUE', icon: <TrendingUp size={14} /> },
        { label: 'Personel Raporu', path: '/reports?tab=PERSONNEL', icon: <UserCheck size={14} /> }
    ]
  },
  { label: 'Ayarlar', path: '/settings', icon: <Settings size={20} />, allowedRoles: [UserRole.SUPER_ADMIN] },
];

export const Sidebar: React.FC<SidebarProps> = ({ currentPath, onNavigate, isOpen, toggleSidebar, isMobile }) => {
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['Finans', 'Raporlama']);

  const sidebarClasses = isMobile
    ? `fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-900 shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`
    : `h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 ease-in-out flex flex-col z-20 ${isOpen ? 'w-64' : 'w-20'}`;

  const handleSupportClick = () => {
    setShowSupportModal(true);
  };

  const handleWhatsAppRedirect = () => {
    window.open('https://wa.me/905550000000', '_blank');
    setShowSupportModal(false);
  };

  const toggleSubMenu = (label: string) => {
    if (expandedMenus.includes(label)) {
      setExpandedMenus(expandedMenus.filter(m => m !== label));
    } else {
      setExpandedMenus([...expandedMenus, label]);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          onClick={toggleSidebar}
        />
      )}

      {/* Support Modal */}
      {showSupportModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl p-6 shadow-2xl relative">
            <button 
              onClick={() => setShowSupportModal(false)} 
              className="absolute top-4 right-4 text-slate-500 hover:text-white"
            >
              <X size={20} />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-brand-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-500">
                <HelpCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Hızlı Destek Merkezi</h3>
              <p className="text-slate-400 text-sm">Sık karşılaşılan sorunlar için otomatik yanıtlar.</p>
            </div>

            <div className="space-y-3 mb-6">
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                <p className="text-xs font-bold text-slate-300 uppercase mb-1">SORU: Giriş yapamıyorum?</p>
                <p className="text-xs text-slate-500">Şifrenizi 'Ayarlar' sayfasından sıfırlayabilir veya OTP limitinizi kontrol edebilirsiniz.</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                <p className="text-xs font-bold text-slate-300 uppercase mb-1">SORU: Fatura görünmüyor?</p>
                <p className="text-xs text-slate-500">Faturalar her ayın 1'inde otomatik oluşturulur. Finans sekmesini kontrol edin.</p>
              </div>
            </div>

            <button 
              onClick={handleWhatsAppRedirect}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold uppercase tracking-wide flex items-center justify-center gap-3 transition-all shadow-lg shadow-green-600/20"
            >
              <MessageCircle size={20} />
              Bize Ulaşın (WhatsApp)
            </button>
          </div>
        </div>
      )}

      <div className={sidebarClasses}>
        <div className="h-24 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800">
          {(isOpen || isMobile) ? (
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-brand-600 rounded-xl shadow-lg shadow-brand-600/40 transform hover:scale-105 transition-transform">
                <Scissors size={26} className="text-white" strokeWidth={2} />
              </div>
              <div className="flex flex-col justify-center">
                <h1 className="text-xl font-black tracking-tighter text-white leading-none flex items-center">
                  BERBER<span className="text-brand-500 ml-0.5">APP</span>
                </h1>
                <span className="text-[9px] font-bold tracking-[0.2em] text-slate-500 uppercase leading-tight mt-1">
                  Enterprise
                </span>
              </div>
            </div>
          ) : (
            <div className="w-full flex justify-center">
               <div className="p-2 bg-brand-600 rounded-xl shadow-lg shadow-brand-600/40">
                <Scissors size={24} className="text-white" />
              </div>
            </div>
          )}
          
          {(!isMobile && isOpen) && (
            <button 
              onClick={toggleSidebar} 
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors ml-auto"
            >
              <ChevronLeft size={18} />
            </button>
          )}

          {(!isMobile && !isOpen) && (
            <button 
              onClick={toggleSidebar} 
              className="absolute -right-3 top-10 bg-slate-800 border border-slate-700 p-1 rounded-full text-slate-400 hover:text-white shadow-lg z-50"
            >
               <ChevronRight size={14} />
            </button>
          )}

          {isMobile && (
             <button 
             onClick={toggleSidebar} 
             className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
           >
             <ChevronLeft size={18} />
           </button>
          )}
        </div>

        <nav className="flex-1 py-6 flex flex-col gap-2 px-3 overflow-y-auto custom-scrollbar">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path || (item.path !== '/' && currentPath.startsWith(item.path));
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isExpanded = expandedMenus.includes(item.label);

            return (
            <div key={item.path}>
              <button
                onClick={() => {
                  if (hasSubItems && (isOpen || isMobile)) {
                      toggleSubMenu(item.label);
                      onNavigate(item.path); // Also navigate to main path
                  } else {
                      onNavigate(item.path);
                      if (isMobile) toggleSidebar();
                  }
                }}
                className={`
                  flex items-center gap-3 px-3 py-3.5 rounded-xl transition-all duration-200 group relative w-full
                  ${isActive 
                    ? 'bg-gradient-to-r from-brand-600/10 to-transparent text-brand-500 border-l-4 border-brand-500' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-white'
                  }
                `}
                title={(!isOpen && !isMobile) ? item.label : undefined}
              >
                <span className={`${isActive ? 'text-brand-500' : 'text-slate-500 group-hover:text-white'} transition-colors`}>
                  {item.icon}
                </span>
                {(isOpen || isMobile) && (
                    <div className="flex-1 flex justify-between items-center">
                        <span className="font-bold text-xs uppercase tracking-wide whitespace-nowrap">{item.label}</span>
                        {hasSubItems && (
                           <div className={`transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}>
                               <ChevronRight size={14} />
                           </div>
                        )}
                    </div>
                )}
              </button>

              {/* Sub-menu */}
              {hasSubItems && isExpanded && (isOpen || isMobile) && (
                <div className="ml-5 mt-1 space-y-1 animate-in slide-in-from-top-2 border-l border-slate-800 pl-2">
                  {item.subItems?.map(sub => (
                      <div 
                        key={sub.label}
                        onClick={() => {
                            onNavigate(sub.path);
                            if(isMobile) toggleSidebar();
                        }}
                        className="flex items-center gap-2 text-[10px] font-bold text-slate-500 px-3 py-2.5 hover:text-brand-500 cursor-pointer transition-colors rounded-lg hover:bg-slate-900/50"
                      >
                        {sub.icon} {sub.label}
                      </div>
                  ))}
                </div>
              )}
            </div>
          )})}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2 bg-slate-50 dark:bg-slate-950/30">
          <button 
            onClick={() => onNavigate('/audit')}
            className={`
              flex items-center gap-3 w-full px-3 py-3 text-slate-500 hover:text-white hover:bg-slate-800 rounded-xl transition-colors
              ${currentPath === '/audit' ? 'bg-slate-800 text-brand-500 shadow-md' : ''}
              ${(!isOpen && !isMobile) && 'justify-center'}
            `}
            title="Denetim Logları"
          >
            <ShieldAlert size={20} />
            {(isOpen || isMobile) && <span className="font-bold text-[11px] uppercase tracking-wide">Denetim</span>}
          </button>

          <button 
            onClick={handleSupportClick}
            className={`
              flex items-center gap-3 w-full px-3 py-3 text-slate-500 hover:text-white hover:bg-slate-800 rounded-xl transition-colors
              ${(!isOpen && !isMobile) && 'justify-center'}
            `}
            title="Destek Talebi"
          >
            <Ticket size={20} />
            {(isOpen || isMobile) && <span className="font-bold text-[11px] uppercase tracking-wide">Destek & Yardım</span>}
          </button>

          <button 
            className={`
              flex items-center gap-3 w-full px-3 py-3 text-red-500 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-colors
              ${(!isOpen && !isMobile) && 'justify-center'}
            `}
            title="Güvenli Çıkış"
          >
            <LogOut size={20} />
            {(isOpen || isMobile) && <span className="font-black text-[10px] uppercase tracking-wide">Güvenli Çıkış</span>}
          </button>
        </div>
      </div>
    </>
  );
};