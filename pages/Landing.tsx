import React, { useState } from 'react';
import { 
  Scissors, Zap, ShieldCheck, User, LayoutDashboard, 
  Store, ChevronRight, Lock, Phone, Mail, ArrowRight, CheckCircle2 
} from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

type LoginRole = 'ADMIN' | 'MANAGER' | 'CUSTOMER' | null;
type AuthStep = 'LOGIN' | 'FORGOT_PW_PHONE' | 'FORGOT_PW_OTP' | 'FORGOT_PW_RESET' | 'ACTIVATION_PENDING';

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [selectedRole, setSelectedRole] = useState<LoginRole>(null);
  const [authStep, setAuthStep] = useState<AuthStep>('LOGIN');
  
  // Login State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Forgot PW State
  const [resetPhone, setResetPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');

  const handleRoleSelect = (role: LoginRole) => {
    setSelectedRole(role);
    setAuthStep('LOGIN');
    setError('');
    setUsername('');
    setPassword('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API delay
    setTimeout(() => {
        if (username === 'admin' && password === 'admin123') {
            onStart();
        } else {
            setError('Kullanıcı adı veya şifre hatalı!');
            setIsLoading(false);
        }
    }, 800);
  };

  const handleForgotPassword = () => {
      setAuthStep('FORGOT_PW_PHONE');
      setError('');
  };

  const sendOtp = () => {
      if(!resetPhone) {
          setError('Lütfen telefon veya e-posta giriniz.');
          return;
      }
      setIsLoading(true);
      setTimeout(() => {
          setIsLoading(false);
          setAuthStep('FORGOT_PW_OTP');
          setError('');
      }, 1000);
  };

  const verifyOtp = () => {
      if(otpCode.length < 4) {
          setError('Lütfen 4 haneli kodu giriniz.');
          return;
      }
      setIsLoading(true);
      setTimeout(() => {
          setIsLoading(false);
          setAuthStep('FORGOT_PW_RESET');
          setError('');
      }, 1000);
  };

  const completeReset = () => {
      // Logic for Activation Preference (Simulated Check)
      // In a real app, we check the backend setting here.
      // For demo purposes, let's assume activation IS required to show the flow.
      setIsLoading(true);
      setTimeout(() => {
          setIsLoading(false);
          setAuthStep('ACTIVATION_PENDING');
      }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden font-sans">
      
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.02)_1px,_transparent_1px)] bg-[length:24px_24px] opacity-20"></div>
      </div>

      <div className="z-10 w-full max-w-6xl px-6 flex flex-col items-center gap-12">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center gap-4 text-center">
           <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-3xl shadow-2xl shadow-brand-500/20 orange-glow backdrop-blur-md">
              <Scissors className="text-brand-500 w-16 h-16" strokeWidth={1.5} />
           </div>
           <div>
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none drop-shadow-xl">
                BERBER<span className="text-brand-500">APP</span>
              </h1>
              <div className="flex items-center justify-center gap-3 mt-3">
                 <div className="h-px w-8 bg-slate-700"></div>
                 <span className="text-slate-500 text-xs font-bold tracking-[0.4em] uppercase">Enterprise Panel</span>
                 <div className="h-px w-8 bg-slate-700"></div>
              </div>
           </div>
        </div>

        {/* 3 ENTRY DOORS */}
        {!selectedRole && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full animate-in fade-in slide-in-from-bottom-8 duration-700">
                
                {/* Admin Entry */}
                <button 
                    onClick={() => handleRoleSelect('ADMIN')}
                    className="group relative bg-slate-900/50 hover:bg-slate-900 border border-slate-800 hover:border-brand-500 p-8 rounded-3xl transition-all duration-300 flex flex-col items-center gap-6 text-center hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-500/10"
                >
                    <div className="p-4 bg-slate-950 rounded-2xl group-hover:bg-brand-500 group-hover:text-white text-slate-400 transition-colors shadow-inner">
                        <ShieldCheck size={32} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-2">Yönetici Girişi</h3>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed">Platform genel ayarları, finansal raporlar ve kullanıcı denetimi.</p>
                    </div>
                    <div className="mt-auto pt-4 w-full">
                        <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-600 group-hover:text-brand-500">
                            Giriş Yap <ArrowRight size={14} />
                        </span>
                    </div>
                </button>

                {/* Manager/Barber Entry */}
                <button 
                    onClick={() => handleRoleSelect('MANAGER')}
                    className="group relative bg-slate-900/50 hover:bg-slate-900 border border-slate-800 hover:border-blue-500 p-8 rounded-3xl transition-all duration-300 flex flex-col items-center gap-6 text-center hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10"
                >
                    <div className="p-4 bg-slate-950 rounded-2xl group-hover:bg-blue-500 group-hover:text-white text-slate-400 transition-colors shadow-inner">
                        <Store size={32} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-2">Kurumsal Giriş</h3>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed">Randevu takvimi, personel yönetimi ve müşteri ilişkileri.</p>
                    </div>
                    <div className="mt-auto pt-4 w-full">
                        <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-600 group-hover:text-blue-500">
                            Giriş Yap <ArrowRight size={14} />
                        </span>
                    </div>
                </button>

                {/* Customer Entry */}
                <button 
                    onClick={() => handleRoleSelect('CUSTOMER')}
                    className="group relative bg-slate-900/50 hover:bg-slate-900 border border-slate-800 hover:border-green-500 p-8 rounded-3xl transition-all duration-300 flex flex-col items-center gap-6 text-center hover:-translate-y-2 hover:shadow-2xl hover:shadow-green-500/10"
                >
                    <div className="p-4 bg-slate-950 rounded-2xl group-hover:bg-green-500 group-hover:text-white text-slate-400 transition-colors shadow-inner">
                        <User size={32} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-2">Müşteri Girişi</h3>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed">Randevu oluşturma, geçmiş işlemler ve profil ayarları.</p>
                    </div>
                    <div className="mt-auto pt-4 w-full">
                        <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-600 group-hover:text-green-500">
                            Giriş Yap <ArrowRight size={14} />
                        </span>
                    </div>
                </button>

            </div>
        )}

        {/* LOGIN / AUTH MODAL */}
        {selectedRole && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
                <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl shadow-2xl relative overflow-hidden flex flex-col">
                    
                    {/* Header Image/Pattern */}
                    <div className="h-32 bg-slate-950 relative overflow-hidden flex items-center justify-center">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.1)_0%,_transparent_70%)]"></div>
                        <div className="z-10 flex flex-col items-center gap-2">
                             {selectedRole === 'ADMIN' && <ShieldCheck className="text-brand-500" size={32} />}
                             {selectedRole === 'MANAGER' && <Store className="text-blue-500" size={32} />}
                             {selectedRole === 'CUSTOMER' && <User className="text-green-500" size={32} />}
                             <h2 className="text-lg font-bold text-white uppercase tracking-widest">
                                 {selectedRole === 'ADMIN' ? 'Yönetici Paneli' : selectedRole === 'MANAGER' ? 'Kurumsal Portal' : 'Müşteri Hesabı'}
                             </h2>
                        </div>
                        <button 
                            onClick={() => setSelectedRole(null)}
                            className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
                        >
                            <ChevronRight className="rotate-180" size={24} />
                        </button>
                    </div>

                    <div className="p-8">
                        {/* 1. LOGIN FORM */}
                        {authStep === 'LOGIN' && (
                            <form onSubmit={handleLogin} className="space-y-5">
                                {error && <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-xl text-xs font-bold text-center">{error}</div>}
                                
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Kullanıcı Adı</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                                        <input 
                                            type="text" 
                                            autoFocus
                                            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white focus:ring-2 focus:ring-brand-500 outline-none transition-all placeholder:text-slate-700" 
                                            placeholder="Kullanıcı Adı"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between ml-1">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase">Şifre</label>
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                                        <input 
                                            type="password" 
                                            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white focus:ring-2 focus:ring-brand-500 outline-none transition-all placeholder:text-slate-700" 
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                    <div className="flex justify-end mt-1">
                                        <button type="button" onClick={handleForgotPassword} className="text-[10px] font-bold text-brand-500 hover:text-white transition-colors uppercase">
                                            Şifremi Unuttum?
                                        </button>
                                    </div>
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={isLoading}
                                    className="w-full bg-brand-600 hover:bg-brand-500 text-white py-4 rounded-xl font-bold uppercase tracking-widest shadow-lg shadow-brand-600/20 transition-all flex items-center justify-center gap-2"
                                >
                                    {isLoading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
                                </button>
                            </form>
                        )}

                        {/* 2. FORGOT PASSWORD - PHONE/MAIL */}
                        {authStep === 'FORGOT_PW_PHONE' && (
                             <div className="space-y-5 animate-in slide-in-from-right">
                                <div className="text-center mb-2">
                                    <h3 className="text-white font-bold text-sm">Hesap Doğrulama</h3>
                                    <p className="text-slate-500 text-xs mt-1">Kayıtlı cep telefonunuzu veya e-posta adresinizi giriniz.</p>
                                </div>
                                {error && <div className="text-red-500 text-xs text-center font-bold">{error}</div>}
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                                    <input 
                                        type="text" 
                                        autoFocus
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white focus:ring-2 focus:ring-brand-500 outline-none" 
                                        placeholder="555 123 45 67"
                                        value={resetPhone}
                                        onChange={(e) => setResetPhone(e.target.value)}
                                    />
                                </div>
                                <button onClick={sendOtp} disabled={isLoading} className="w-full bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-bold uppercase text-xs">
                                    {isLoading ? 'Gönderiliyor...' : 'Doğrulama Kodu Gönder'}
                                </button>
                                <button onClick={() => setAuthStep('LOGIN')} className="w-full text-slate-500 text-xs hover:text-white mt-2">Giriş Ekranına Dön</button>
                             </div>
                        )}

                        {/* 3. FORGOT PASSWORD - OTP */}
                        {authStep === 'FORGOT_PW_OTP' && (
                             <div className="space-y-5 animate-in slide-in-from-right">
                                <div className="text-center mb-2">
                                    <h3 className="text-white font-bold text-sm">Kodu Giriniz</h3>
                                    <p className="text-slate-500 text-xs mt-1">{resetPhone} numarasına gönderilen 4 haneli kodu giriniz.</p>
                                </div>
                                {error && <div className="text-red-500 text-xs text-center font-bold">{error}</div>}
                                <div className="flex justify-center">
                                    <input 
                                        type="text" 
                                        autoFocus
                                        maxLength={4}
                                        className="w-32 bg-slate-950 border border-slate-800 rounded-xl py-4 text-center text-2xl font-mono text-white focus:ring-2 focus:ring-brand-500 outline-none tracking-widest" 
                                        placeholder="0000"
                                        value={otpCode}
                                        onChange={(e) => setOtpCode(e.target.value)}
                                    />
                                </div>
                                <button onClick={verifyOtp} disabled={isLoading} className="w-full bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-bold uppercase text-xs">
                                    {isLoading ? 'Kontrol Ediliyor...' : 'Doğrula ve Devam Et'}
                                </button>
                             </div>
                        )}

                         {/* 4. FORGOT PASSWORD - RESET */}
                         {authStep === 'FORGOT_PW_RESET' && (
                             <div className="space-y-5 animate-in slide-in-from-right">
                                <div className="text-center mb-2">
                                    <h3 className="text-white font-bold text-sm">Yeni Şifre Belirle</h3>
                                </div>
                                <input type="password" placeholder="Yeni Şifre" className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" />
                                <input type="password" placeholder="Yeni Şifre (Tekrar)" className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none" />
                                <button onClick={completeReset} disabled={isLoading} className="w-full bg-brand-600 hover:bg-brand-500 text-white py-3 rounded-xl font-bold uppercase text-xs shadow-lg">
                                    {isLoading ? 'İşleniyor...' : 'Şifreyi Güncelle'}
                                </button>
                             </div>
                        )}

                        {/* 5. ACTIVATION PENDING MESSAGE */}
                        {authStep === 'ACTIVATION_PENDING' && (
                             <div className="space-y-6 text-center animate-in zoom-in duration-300">
                                <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto text-yellow-500">
                                    <ShieldCheck size={40} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Talep İletildi</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        Şifre sıfırlama işleminiz tamamlandı. 
                                        <br/><br/>
                                        <span className="text-brand-500 font-bold uppercase text-xs">Sistem Ayarı:</span>
                                        <br/>
                                        Güvenlik ayarları gereği, hesabınız <span className="text-white font-bold">Yönetici Onayı</span> (Berber Admin) sonrasında aktif olacaktır. Onaylandığında SMS ile bilgilendirileceksiniz.
                                    </p>
                                </div>
                                <button onClick={() => setAuthStep('LOGIN')} className="w-full bg-slate-800 text-white py-3 rounded-xl font-bold uppercase text-xs">
                                    Tamam
                                </button>
                             </div>
                        )}

                    </div>
                    
                    {/* Footer Info */}
                    <div className="bg-slate-950 p-4 text-center border-t border-slate-900">
                        <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">
                            Secure 256-bit SSL Encrypted Connection
                        </p>
                    </div>
                </div>
            </div>
        )}
      </div>
      
      {/* Footer Decoration */}
      <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-slate-900 via-brand-600 to-slate-900 opacity-50"></div>
    </div>
  );
};