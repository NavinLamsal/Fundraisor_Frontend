'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { TrendingUp, Users, Heart, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div style={{ 
    background: 'white', 
    padding: '2rem', 
    borderRadius: '24px', 
    border: '1px solid #f1f5f9',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)'
  }}>
    <div style={{ 
      width: '48px', 
      height: '48px', 
      borderRadius: '14px', 
      background: color + '15', 
      color: color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Icon size={24} />
    </div>
    <div>
      <p style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: '600' }}>{title}</p>
      <h3 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a', margin: '0.25rem 0' }}>{value}</h3>
    </div>
  </div>
);

export default function DashboardOverview() {
  const { user } = useAuth();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ 
        background: 'linear-gradient(135deg, var(--primary) 0%, #059669 100%)',
        padding: '3rem',
        borderRadius: '32px',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>Welcome back, {user.name}! 👋</h2>
          <p style={{ fontSize: '1.1rem', opacity: 0.9, maxWidth: '500px' }}>
            Your dashboard gives you a bird's eye view of your global impact and security settings.
          </p>
        </div>
        <div style={{ 
          position: 'absolute', 
          right: '-20px', 
          bottom: '-20px', 
          opacity: 0.1, 
          transform: 'rotate(-15deg)' 
        }}>
          <Heart size={200} fill="white" />
        </div>
      </header>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '1.5rem' 
      }}>
        <StatCard title="Total Donations" value="$12,450.00" icon={Heart} color="#02a95c" />
        <StatCard title="Active Campaigns" value="3" icon={TrendingUp} color="#3b82f6" />
        <StatCard title="Total Supporters" value="284" icon={Users} color="#8b5cf6" />
      </div>

      <section style={{ 
        background: 'white', 
        padding: '2.5rem', 
        borderRadius: '28px', 
        border: '1px solid #f1f5f9',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '800' }}>Recent Activities</h3>
          <button style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            View all <ArrowUpRight size={16} />
          </button>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { action: 'Donation received', target: 'Save the Oceans', amount: '+$50.00', time: '2 hours ago' },
            { action: 'Campaign updated', target: 'Tech4All Startups', amount: null, time: '5 hours ago' },
            { action: 'Security alert', target: 'Login from new device', amount: null, time: 'Yesterday' },
          ].map((item, i) => (
            <div key={i} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '1.25rem',
              borderRadius: '20px',
              background: '#f8fafc',
              border: '1px solid #f1f5f9'
            }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'white', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Heart size={18} color="#02a95c" />
                </div>
                <div>
                  <p style={{ fontWeight: '700', fontSize: '0.95rem' }}>{item.action}</p>
                  <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{item.target}</p>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                {item.amount && <p style={{ fontWeight: '800', color: 'var(--primary)' }}>{item.amount}</p>}
                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
