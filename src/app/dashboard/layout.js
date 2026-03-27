'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Megaphone, 
  ShieldCheck, 
  LogOut, 
  Heart,
  ChevronRight,
  User
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';

const SidebarLink = ({ href, icon: Icon, label, active }) => (
  <Link href={href}>
    <motion.div
      whileHover={{ x: 5 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.85rem 1.25rem',
        borderRadius: '16px',
        background: active ? '#effaf5' : 'transparent',
        color: active ? 'var(--primary)' : '#64748b',
        fontWeight: active ? '700' : '500',
        transition: 'all 0.2s',
        marginBottom: '0.5rem'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Icon size={20} />
        <span>{label}</span>
      </div>
      {active && <ChevronRight size={16} />}
    </motion.div>
  </Link>
);

export default function DashboardLayout({ children }) {
  const { user, logout, loading } = useAuth();
  const pathname = usePathname();

  if (loading) return null;
  if (!user) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', flexDirection: 'column', gap: '1rem' }}>
        <h2 style={{ fontWeight: '800' }}>Authentication Required</h2>
        <Link href="/" style={{ color: 'var(--primary)', fontWeight: '600' }}>Return to Home</Link>
      </div>
    );
  }

  if (!user.id_verified) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', flexDirection: 'column', gap: '1.5rem', textAlign: 'center', padding: '2rem' }}>
        <div style={{ background: '#fef2f2', color: '#ef4444', padding: '1rem', borderRadius: '50%', marginBottom: '0.5rem' }}>
          <ShieldCheck size={48} />
        </div>
        <h2 style={{ fontWeight: '900', fontSize: '1.75rem' }}>Account Not Verified</h2>
        <p style={{ color: '#64748b', maxWidth: '400px', lineHeight: 1.6 }}>
          Please verify your email address to access the dashboard and start your fundraising journey.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => window.dispatchEvent(new Event('auth-logout'))}
            style={{ padding: '0.75rem 1.5rem', borderRadius: '12px', fontWeight: '700', border: '1px solid #e2e8f0' }}
          >
            Sign Out
          </button>
          <Link 
            href="/" 
            style={{ background: 'var(--primary)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '12px', fontWeight: '700' }}
          >
            Go Verify
          </Link>
        </div>
      </div>
    );
  }

  const navItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Overview' },
    { href: '/dashboard/campaigns', icon: Megaphone, label: 'My Campaigns' },
    { href: '/dashboard/security', icon: ShieldCheck, label: 'Security & Auth' },
    { href: '/dashboard/profile', icon: User, label: 'Account Profile' },
  ];

  return (
    <div className="dashboard-shell">
      {/* Sidebar */}
      <aside className="dashboard-sidebar" style={{ padding: '2rem 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: '900', fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '3rem', paddingLeft: '0.5rem' }}>
          <Heart size={24} fill="currentColor" />
          KindHeart
        </div>

        <nav style={{ flex: 1 }}>
          <p style={{ fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.05em', marginBottom: '1rem', paddingLeft: '1.25rem' }}>
            Menu
          </p>
          {navItems.map((item) => (
            <SidebarLink 
              key={item.href}
              {...item}
              active={pathname === item.href}
            />
          ))}
        </nav>

        <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem' }}>
          <button 
            onClick={logout}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem', 
              width: '100%', 
              padding: '0.85rem 1.25rem', 
              color: '#ef4444', 
              fontWeight: '600',
              borderRadius: '16px',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#fef2f2'}
            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Content Area */}
      <main className="dashboard-main">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: '800', color: '#0f172a' }}>
              {navItems.find(i => i.href === pathname)?.label || 'Dashboard'}
            </h1>
            <p style={{ color: '#64748b', fontSize: '0.95rem' }}>Manage your fundraising journey and security.</p>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '0.9rem', fontWeight: '700' }}>{user.name}</p>
              <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Verified Supporter</p>
            </div>
            <div style={{ 
              width: '45px', 
              height: '45px', 
              borderRadius: '14px', 
              background: '#effaf5', 
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '800',
              fontSize: '1.2rem',
              border: '1px solid #d1fae5'
            }}>
              {user.name.charAt(0)}
            </div>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}
