import React from 'react';

// Role Definitions
export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  SUPPORT = 'SUPPORT',
  FINANCE = 'FINANCE',
  ANALYST = 'ANALYST',
}

// Transaction Type (Customer Billing)
export interface Transaction {
  id: string;
  userId: string;
  type: 'DEBT' | 'PAYMENT';
  amount: number;
  description: string;
  date: string;
  category?: string;
}

// Campaign Management
export interface Campaign {
  id: string;
  title: string;
  description: string;
  isActive: boolean;
  type: 'DISCOUNT' | 'LOYALTY' | 'SPECIAL';
}

// App Parameters (Feature Flags for the Barber)
export interface AppParameter {
  id: string;
  key: string;
  label: string;
  isEnabled: boolean;
  category: 'BOOKING' | 'UI' | 'MODULE' | 'SYSTEM';
}

// Unified Financial Item Type (Product = 1, Expense = 2, Material = 3)
export type UnitType = 'ADET' | 'KG' | 'LT' | 'PAKET' | 'GRAM';

export interface FinancialItem {
  id: string;
  type: 1 | 2 | 3; // 1=Product, 2=Expense, 3=Material
  name: string; // Maps to Product Name, Expense Name, Material Name
  description: string;
  unit: UnitType;
  buyingPrice: number;
  sellingPrice: number;
  quantity: number; // Stock or Amount used
  date?: string; // For expenses mostly
  category?: string;
}

// Supplier Interface (New)
export interface Supplier {
  id: string;
  companyName: string;
  contactName: string;
  phone: string;
  category: 'COSMETICS' | 'TEXTILE' | 'FURNITURE' | 'GENERAL';
  balance: number; // Borç/Alacak durumu
  lastOrderDate: string;
}

// Personnel Performance Interface (New for Reports)
export interface PersonnelPerformance {
  id: string;
  fullName: string;
  role: string;
  customerCount: number;
  totalRevenue: number;
  commission: number;
  rating: number;
}

// Legacy interfaces kept for compatibility if needed, but we will move to FinancialItem
export interface Material extends FinancialItem {}
export interface Expense extends FinancialItem {}

// User Entity
export interface User {
  id: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  role: UserRole;
  status: 'ACTIVE' | 'SUSPENDED' | 'PENDING';
  lastLogin: string;
  city: string;
  subscriptionPlan: 'FREE' | 'PRO' | 'PREMIUM' | 'ELITE';
  avatarUrl?: string;
  agreementDate: string;
  nextPaymentDate: string;
}

// Audit Log Entity
export interface AuditLog {
  id: string;
  action: string;
  performedBy: string;
  targetResource: string;
  timestamp: string;
  ipAddress: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
}

// Ticket Entity
export interface Ticket {
  id: string;
  subject: string;
  user: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  created: string;
}

// Dashboard Stats
export interface DashboardMetrics {
  totalUsers: number;
  activeUserRate: number;
  monthlyRevenue: number;
  otpFailureRate: number;
  dailySignups: number;
}

// Navigation Item
export interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  allowedRoles: UserRole[];
  subItems?: { label: string; path: string; icon?: React.ReactNode }[];
}

// Theme Types
export type ThemeColor = 'green' | 'orange' | 'blue' | 'slate' | 'zinc';

export interface ThemeConfig {
  mode: 'light' | 'dark';
  color: ThemeColor;
}