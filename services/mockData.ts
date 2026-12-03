
import { User, UserRole, AuditLog, Ticket, DashboardMetrics, Transaction, Supplier, PersonnelPerformance } from '../types';

export const MOCK_USERS: User[] = [
  // Changed subscriptionPlan from 'ENTERPRISE' to 'ELITE'
  { id: '1', fullName: 'Ali Yılmaz', companyName: 'Elite Erkek Kuaförü', email: 'ali.yilmaz@berberapp.com', phone: '+90 555 111 2233', role: UserRole.SUPER_ADMIN, status: 'ACTIVE', lastLogin: '2023-10-27T10:00:00Z', city: 'İstanbul', subscriptionPlan: 'ELITE', agreementDate: '2023-01-15', nextPaymentDate: '2023-11-15' },
  { id: '2', fullName: 'Ayşe Demir', companyName: 'Stil Barber Shop', email: 'ayse.d@berberapp.com', phone: '+90 555 222 3344', role: UserRole.ADMIN, status: 'ACTIVE', lastLogin: '2023-10-27T09:30:00Z', city: 'Ankara', subscriptionPlan: 'PRO', agreementDate: '2023-03-10', nextPaymentDate: '2023-11-10' },
  { id: '3', fullName: 'Mehmet Kaya', companyName: 'Kaya Saç Tasarım', email: 'mehmet.k@gmail.com', phone: '+90 555 333 4455', role: UserRole.FINANCE, status: 'ACTIVE', lastLogin: '2023-10-26T14:20:00Z', city: 'İzmir', subscriptionPlan: 'PRO', agreementDate: '2023-05-20', nextPaymentDate: '2023-11-20' },
  { id: '4', fullName: 'Zeynep Çelik', companyName: 'Zeynep Güzellik', email: 'zeynep.c@hotmail.com', phone: '+90 555 444 5566', role: UserRole.SUPPORT, status: 'ACTIVE', lastLogin: '2023-10-27T08:15:00Z', city: 'Bursa', subscriptionPlan: 'FREE', agreementDate: '2023-06-01', nextPaymentDate: '2023-11-01' },
  { id: '5', fullName: 'Ahmet Öztürk', companyName: 'Antalya Barber Club', email: 'ahmet.o@outlook.com', phone: '+90 555 555 6677', role: UserRole.ANALYST, status: 'SUSPENDED', lastLogin: '2023-10-20T11:00:00Z', city: 'Antalya', subscriptionPlan: 'FREE', agreementDate: '2023-08-15', nextPaymentDate: '2023-11-15' },
  // Changed subscriptionPlan from 'ENTERPRISE' to 'ELITE'
  { id: '6', fullName: 'Canan Arslan', companyName: 'Golden Scissors', email: 'canan.a@gmail.com', phone: '+90 555 666 7788', role: UserRole.ADMIN, status: 'PENDING', lastLogin: '2023-10-27T10:05:00Z', city: 'İstanbul', subscriptionPlan: 'ELITE', agreementDate: '2023-09-01', nextPaymentDate: '2023-11-01' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', userId: '1', type: 'DEBT', amount: 5000, description: 'Yıllık Lisans Bedeli', date: '2023-01-15', category: 'Lisans' },
  { id: 't2', userId: '1', type: 'PAYMENT', amount: 5000, description: 'Banka Havalesi', date: '2023-01-16', category: 'Tahsilat' },
  { id: 't3', userId: '1', type: 'DEBT', amount: 250, description: 'SMS Paketi (1000 Adet)', date: '2023-06-20', category: 'Ek Hizmet' },
  { id: 't4', userId: '1', type: 'PAYMENT', amount: 250, description: 'Kredi Kartı', date: '2023-06-21', category: 'Tahsilat' },
  { id: 't5', userId: '1', type: 'DEBT', amount: 500, description: 'Özel Destek Hizmeti', date: '2023-10-25', category: 'Servis' },
];

// Mock Suppliers
export const MOCK_SUPPLIERS: Supplier[] = [
  { id: 's1', companyName: 'Loreal Toptan', contactName: 'Ahmet Bey', phone: '0555 123 4567', category: 'COSMETICS', balance: 1500, lastOrderDate: '2023-10-20' },
  { id: 's2', companyName: 'Berber Tekstil', contactName: 'Mehmet Usta', phone: '0532 987 6543', category: 'TEXTILE', balance: 0, lastOrderDate: '2023-10-15' },
  { id: 's3', companyName: 'Makasçı Ali', contactName: 'Ali Demir', phone: '0505 111 2233', category: 'GENERAL', balance: 250, lastOrderDate: '2023-10-25' },
];

// Mock Personnel Stats for Reports
export const MOCK_PERSONNEL_STATS: PersonnelPerformance[] = [
  { id: 'p1', fullName: 'Mustafa Yılmaz', role: 'Kıdemli Usta', customerCount: 145, totalRevenue: 45000, commission: 11250, rating: 4.9 },
  { id: 'p2', fullName: 'Emre Can', role: 'Kalfa', customerCount: 98, totalRevenue: 22500, commission: 4500, rating: 4.6 },
  { id: 'p3', fullName: 'Burak Deniz', role: 'Çırak', customerCount: 45, totalRevenue: 6500, commission: 650, rating: 4.2 },
];

// Specific Dashboard Data
export interface DashboardAppointment {
  id: string;
  customerName: string;
  barberShop: string;
  time: string;
  service: string;
  status: 'COMPLETED' | 'UPCOMING' | 'CANCELLED';
}

export const TODAY_APPOINTMENTS: DashboardAppointment[] = [
  { id: 'a1', customerName: 'Murat Can', barberShop: 'Elite Erkek Kuaförü', time: '14:30', service: 'Saç & Sakal Kesimi', status: 'UPCOMING' },
  { id: 'a2', customerName: 'Selim Akın', barberShop: 'Golden Scissors', time: '15:15', service: 'Cilt Bakımı', status: 'UPCOMING' },
  { id: 'a3', customerName: 'Hakan Mert', barberShop: 'Stil Barber Shop', time: '16:00', service: 'Saç Kesimi', status: 'UPCOMING' },
  { id: 'a4', customerName: 'Burak Tan', barberShop: 'Elite Erkek Kuaförü', time: '16:45', service: 'Sakal Tasarımı', status: 'UPCOMING' },
  { id: 'a5', customerName: 'Ege Su', barberShop: 'Kaya Saç Tasarım', time: '13:00', service: 'Fön & Yıkama', status: 'COMPLETED' },
];

export interface TopBarber {
  shopName: string;
  ownerName: string;
  appointmentCount: number;
  usageScore: number; // 0-100
  plan: string;
}

export const TOP_BARBERS: TopBarber[] = [
  { shopName: 'Elite Erkek Kuaförü', ownerName: 'Ali Yılmaz', appointmentCount: 452, usageScore: 98, plan: 'ELITE' },
  { shopName: 'Golden Scissors', ownerName: 'Canan Arslan', appointmentCount: 389, usageScore: 92, plan: 'ELITE' },
  { shopName: 'Stil Barber Shop', ownerName: 'Ayşe Demir', appointmentCount: 245, usageScore: 85, plan: 'PRO' },
  { shopName: 'Kaya Saç Tasarım', ownerName: 'Mehmet Kaya', appointmentCount: 210, usageScore: 78, plan: 'PRO' },
  { shopName: 'Bursa Makas', ownerName: 'Eren Balcı', appointmentCount: 156, usageScore: 65, plan: 'FREE' },
];

export const PACKAGE_DISTRIBUTION = [
  { name: 'Başlangıç (Free)', count: 420, color: '#94a3b8' },
  { name: 'Profesyonel (Pro)', count: 185, color: '#22c55e' },
  { name: 'Kurumsal (VIP)', count: 64, color: '#a855f7' },
];

export const MOCK_LOGS: AuditLog[] = [
  { id: 'log_1', action: 'KULLANICI_SIL', performedBy: 'Ali Yılmaz', targetResource: 'Kullanıcı: 1023', timestamp: '2023-10-27 10:15:23', ipAddress: '192.168.1.1', severity: 'CRITICAL' },
  { id: 'log_2', action: 'ROL_GUNCELLE', performedBy: 'Ali Yılmaz', targetResource: 'Kullanıcı: 5', timestamp: '2023-10-27 10:10:00', ipAddress: '192.168.1.1', severity: 'WARNING' },
  { id: 'log_3', action: 'GIRIS_BASARILI', performedBy: 'Ayşe Demir', targetResource: 'Sistem', timestamp: '2023-10-27 09:30:01', ipAddress: '10.0.0.5', severity: 'INFO' },
  { id: 'log_4', action: 'VERI_DISA_AKTAR', performedBy: 'Mehmet Kaya', targetResource: 'Finans Raporu Q3', timestamp: '2023-10-26 14:25:00', ipAddress: '10.0.0.12', severity: 'INFO' },
  { id: 'log_5', action: 'AYAR_DEGISTIR', performedBy: 'Ali Yılmaz', targetResource: 'OTP Limiti', timestamp: '2023-10-26 09:00:00', ipAddress: '192.168.1.1', severity: 'WARNING' },
];

export const MOCK_TICKETS: Ticket[] = [
  { id: 'T-1001', subject: 'Login failing with OTP', user: 'customer1@gmail.com', status: 'OPEN', priority: 'HIGH', created: '2023-10-27 08:00' },
  { id: 'T-1002', subject: 'Billing invoice incorrect', user: 'barbershop_elite@yahoo.com', status: 'IN_PROGRESS', priority: 'MEDIUM', created: '2023-10-26 15:30' },
  { id: 'T-1003', subject: 'Feature request: Dark mode', user: 'new_barber@gmail.com', status: 'RESOLVED', priority: 'LOW', created: '2023-10-25 10:00' },
];

export const MOCK_METRICS: DashboardMetrics = {
  totalUsers: 669, // Toplam Berber Sayısı
  activeUserRate: 84.2,
  monthlyRevenue: 158400,
  otpFailureRate: 1.4,
  dailySignups: 12,
};

export const MOCK_APPOINTMENTS = [
  { id: 1, name: 'Mert Yılmaz', time: '14:30', service: 'Saç & Sakal', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  { id: 2, name: 'Caner Akın', time: '15:15', service: 'Cilt Bakımı', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { id: 3, name: 'Burak Deniz', time: '16:00', service: 'Saç Kesimi', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
  { id: 4, name: 'Emre Can', time: '17:30', service: 'Fön & Yıkama', img: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop' },
];
