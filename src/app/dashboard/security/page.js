'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import {
  Shield,
  Key,
  Smartphone,
  Mail,
  CheckCircle,
  XCircle,
  Clock,
  Trash2,
  AlertTriangle
} from 'lucide-react';

const SecuritySection = ({ title, description, children }) => (
  <section style={{
    background: 'white',
    padding: '2.5rem',
    borderRadius: '28px',
    border: '1px solid #f1f5f9',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  }}>
    <div>
      <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a' }}>{title}</h3>
      <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '0.25rem' }}>{description}</p>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {children}
    </div>
  </section>
);

const SettingRow = ({ icon: Icon, title, description, badge, onClick, danger }) => (
  <div style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.25rem',
    borderRadius: '20px',
    background: '#f8fafc',
    border: '1px solid #f1f5f9',
    transition: 'all 0.2s'
  }}>
    <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
      <div style={{
        width: '44px',
        height: '44px',
        borderRadius: '12px',
        background: 'white',
        border: '1px solid #e2e8f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: danger ? '#ef4444' : 'var(--primary)'
      }}>
        <Icon size={20} />
      </div>
      <div>
        <p style={{ fontWeight: '700', fontSize: '1rem', color: '#1e293b' }}>{title}</p>
        <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{description}</p>
      </div>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      {badge}
      <Link
        href={onClick === 'totp' ? '/dashboard/security/totp' : '#'}
        style={{
          fontSize: '0.85rem',
          fontWeight: '700',
          color: danger ? '#ef4444' : 'var(--primary)',
          background: 'white',
          padding: '0.5rem 1rem',
          borderRadius: '10px',
          border: '1px solid #e2e8f0'
        }}
      >
        Manage
      </Link>
    </div>
  </div>
);

export default function SecuritySettings() {
  const { user } = useAuth();
  const [is2faEnabled, setIs2faEnabled] = useState(user.is_2fa_enabled);
  const [isTotpEnabled, setIsTotpEnabled] = useState(user.is_totp_enabled);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '900px' }}>
      <div style={{
        background: '#effaf5',
        padding: '1.5rem',
        borderRadius: '24px',
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
        border: '1px solid #d1fae5'
      }}>
        <div style={{ color: '#02a95c' }}><Shield size={24} /></div>
        <p style={{ fontSize: '0.95rem', fontWeight: '600', color: '#065f46' }}>
          Your account security is <strong>Healthy</strong>. 2-Factor Authentication is active.
        </p>
      </div>

      <SecuritySection
        title="Authentication"
        description="Manage your password and how you sign in to your KindHeart account."
      >
        <SettingRow
          icon={Key}
          title="Change Password"
          description="Last changed 3 months ago. Highly secure password."
          onClick={() => { }}
        />
        <SettingRow
          icon={Smartphone}
          title="Authenticator App"
          description="Secure your account with a mobile authenticator app (TOTP)."
          badge={
            <span style={{
              display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', fontWeight: '800', color: isTotpEnabled ? '#10b981' : '#ef4444', background: '#d1fae5', padding: '0.2rem 0.6rem', borderRadius: '100px'
            }}>{isTotpEnabled ? <CheckCircle size={12} /> : <XCircle size={12} />} {isTotpEnabled ? 'ON' : 'OFF'}</span>}
          onClick="totp"
        />

        <SettingRow
          icon={Mail}
          title="Email Verification"
          description="Primary email used for sign in and notifications."
          badge={<span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', fontWeight: '800', color: '#10b981', background: '#d1fae5', padding: '0.2rem 0.6rem', borderRadius: '100px' }}><CheckCircle size={12} /> VERIFIED</span>}
          onClick={() => { }}
        />
      </SecuritySection>

      <SecuritySection
        title="Trusted Devices"
        description="Devices that don't require 2FA during login. Expire after 30 days."
      >
        <div style={{ padding: '0.5rem 1.25rem', display: 'flex', justifyContent: 'space-between', opacity: 0.5, fontSize: '0.75rem', fontWeight: '700' }}>
          <span>DEVICE / BROWSER</span>
          <span>LAST ACTIVE</span>
        </div>
        {[
          { name: 'MacBook Pro / Chrome', loc: 'San Francisco, US', time: 'Active now', current: true },
          { name: 'iPhone 15 / Safari', loc: 'Berlin, DE', time: '2 days ago', current: false },
        ].map((device, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1.25rem',
            borderRadius: '20px',
            background: '#f8fafc',
            border: '1px solid #f1f5f9'
          }}>
            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'white',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#64748b'
              }}>
                <Smartphone size={20} />
              </div>
              <div>
                <p style={{ fontWeight: '700', fontSize: '0.95rem' }}>{device.name} {device.current && <span style={{ color: 'var(--primary)', marginLeft: '0.5rem' }}>(Current)</span>}</p>
                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{device.loc}</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <p style={{ fontSize: '0.85rem', fontWeight: '600', color: '#64748b' }}>{device.time}</p>
              {!device.current && <button style={{ color: '#ef4444' }}><Trash2 size={18} /></button>}
            </div>
          </div>
        ))}
      </SecuritySection>

      <section style={{
        padding: '2.5rem',
        borderRadius: '28px',
        border: '1px dashed #fee2e2',
        background: '#fffafb',
        display: 'flex',
        gap: '1.5rem',
        alignItems: 'center'
      }}>
        <div style={{
          width: '56px',
          height: '56px',
          borderRadius: '16px',
          background: '#fee2e2',
          color: '#ef4444',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}>
          <AlertTriangle size={28} />
        </div>
        <div style={{ flex: 1 }}>
          <h4 style={{ fontWeight: '800', color: '#991b1b' }}>Advanced Account Control</h4>
          <p style={{ fontSize: '0.9rem', color: '#b91c1c', opacity: 0.8, marginTop: '0.25rem' }}>
            Looking to deactivate or delete your account? These actions are permanent.
          </p>
        </div>
        <button style={{
          background: '#ef4444',
          color: 'white',
          padding: '0.75rem 1.25rem',
          borderRadius: '12px',
          fontWeight: '700',
          fontSize: '0.85rem'
        }}>
          Action Center
        </button>
      </section>
    </div>
  );
}
