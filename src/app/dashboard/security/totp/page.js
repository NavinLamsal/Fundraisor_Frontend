'use client';

import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Shield, RefreshCw, CheckCircle, AlertCircle, Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function TOTPSetup() {
  const [step, setStep] = useState(1); // 1: Generate, 2: Verify
  const [qrCode, setQrCode] = useState(null);
  const [secret, setSecret] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/users/totp/setup/');
      if (res.success) {
        setQrCode(res.data.qr_code);
        setSecret(res.data.secret);
        setStep(2);
      }
    } catch (err) {
      setError(err.message || 'Failed to generate QR code');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/users/totp/setup/verify/', { otp });
      if (res.success) {
        setSuccess(true);
      }
    } catch (err) {
      setError(err.message || 'Invalid verification code');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '4rem 2rem' }}>
        <div style={{ color: 'var(--primary)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
          <CheckCircle size={80} />
        </div>
        <h2 style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '1rem' }}>TOTP Enabled!</h2>
        <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: 1.6 }}>
          Your account is now protected with Two-Factor Authentication. Use your authenticator app for future logins.
        </p>
        <Link href="/dashboard/security" style={{ background: 'var(--primary)', color: 'white', padding: '1rem 2rem', borderRadius: '16px', fontWeight: '700' }}>
          Back to Security
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <Link href="/dashboard/security" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#64748b', marginBottom: '2rem' }}>
        <ArrowLeft size={18} /> Back to Security Settings
      </Link>

      <div style={{ background: 'white', padding: '3rem', borderRadius: '32px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--primary)', marginBottom: '1rem' }}>
            <Shield size={32} />
            <h1 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a' }}>Setup Authenticator</h1>
          </div>
          <p style={{ color: '#64748b', lineHeight: 1.6 }}>
            Add an extra layer of security to your account by using an authenticator app (like Google Authenticator or Authy).
          </p>
        </div>

        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fee2e2', padding: '1rem', borderRadius: '14px', color: '#ef4444', marginBottom: '2rem', display: 'flex', gap: '0.5rem' }}>
            <AlertCircle size={20} />
            <span style={{ fontSize: '0.9rem' }}>{error}</span>
          </div>
        )}

        {step === 1 ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: '2rem', opacity: 0.6 }}>
              <Shield size={100} style={{ margin: '0 auto' }} />
            </div>
            <button 
              onClick={handleGenerate}
              disabled={loading}
              style={{ background: 'var(--primary)', color: 'white', padding: '1rem 2rem', borderRadius: '16px', fontWeight: '700', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <><RefreshCw size={20} /> Generate Secret Key</>}
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontWeight: '700', marginBottom: '1.5rem', fontSize: '1.1rem' }}>1. Scan this QR Code</p>
              {qrCode ? (
                <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '20px', display: 'inline-block', border: '1px dashed #cbd5e1' }}>
                  <img src={`data:image/png;base64,${qrCode}`} alt="TOTP QR Code" style={{ width: '200px', height: '200px' }} />
                </div>
              ) : (
                <div style={{ width: '200px', height: '200px', background: '#f1f5f9', borderRadius: '20px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Loader2 className="animate-spin" />
                </div>
              )}
              <div style={{ marginTop: '1.5rem' }}>
                <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Or enter this secret key manually:</p>
                <code style={{ background: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: '700', letterSpacing: '0.1em' }}>{secret}</code>
              </div>
            </div>

            <form onSubmit={handleVerify} style={{ borderTop: '1px solid #f1f5f9', paddingTop: '2rem' }}>
              <p style={{ fontWeight: '700', marginBottom: '1rem', fontSize: '1.1rem', textAlign: 'center' }}>2. Enter Verification Code</p>
              <input 
                type="text"
                placeholder="000 000"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                required
                style={{ width: '100%', textAlign: 'center', fontSize: '1.5rem', fontWeight: '800', letterSpacing: '0.2em', marginBottom: '1.5rem' }}
              />
              <button 
                type="submit"
                disabled={loading || otp.length < 6}
                style={{ background: 'var(--primary)', color: 'white', padding: '1rem', borderRadius: '16px', fontWeight: '700', width: '100%', opacity: otp.length < 6 ? 0.6 : 1 }}
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : 'Verify & Enable'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
