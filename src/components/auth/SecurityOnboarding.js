'use client';

import React, { useState } from 'react';
import { Shield, Smartphone, Mail, ArrowRight, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '@/lib/api';

const SecurityOnboarding = ({ onComplete }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [step, setStep] = useState('email'); // email | totp_setup | totp_qr_show | totp_verify | success
  const [totpData, setTotpData] = useState(null); // { qr_code, secret }
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const enableEmail2FA = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/users/2fa/enable/');
      if (res.success) {
        setStep('totp_setup');
      }
    } catch (err) {
      setError(err.message || 'Failed to enable Email 2FA');
    } finally {
      setLoading(false);
    }
  };

  const startTotpSetup = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/users/totp/setup/');
      if (res.success) {
        setTotpData(res.data);
        setStep('totp_verify');
      }
    } catch (err) {
      setError(err.message || 'Failed to start TOTP setup');
    } finally {
      setLoading(false);
    }
  };

  const verifyTotp = async (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length < 6) return;

    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/users/totp/setup/verify/', { otp: otpValue });
      if (res.success) {
        setStep('success');
      }
    } catch (err) {
      setError(err.message || 'Invalid TOTP code');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) value = value.slice(-1);
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      document.getElementById(`totp-otp-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`totp-otp-${index - 1}`).focus();
    }
  };

  if (step === 'success') {
    return (
      <div style={{ textAlign: 'center', padding: '1rem' }}>
        <div style={{ color: 'var(--primary)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
          <CheckCircle size={64} />
        </div>
        <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1rem' }}>Account Secured!</h3>
        <p style={{ color: '#64748b', marginBottom: '2rem' }}>You've successfully set up additional security for your account.</p>
        <button
          onClick={onComplete}
          style={{ width: '100%', padding: '1rem', background: 'var(--primary)', color: 'white', borderRadius: '16px', fontWeight: '700' }}
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', padding: '0.5rem' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '20px', background: '#effaf5', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
          <Shield size={32} />
        </div>
        <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>
          {step === 'email' ? 'Email Security' : 'Authenticator App'}
        </h3>
        <p style={{ color: '#64748b', lineHeight: 1.5 }}>
          {step === 'email'
            ? 'Start by enabling email verification for an extra layer of protection.'
            : 'Next, set up an authenticator app for the highest level of security.'}
        </p>
      </div>

      {error && (
        <div style={{ background: '#fef2f2', color: '#ef4444', padding: '0.75rem', borderRadius: '10px', fontSize: '0.85rem', display: 'flex', gap: '0.5rem' }}>
          <AlertCircle size={16} /> {error}
        </div>
      )}

      {step === 'email' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <motion.button
            whileHover={{ x: 5 }}
            onClick={enableEmail2FA}
            disabled={loading}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1.25rem',
              borderRadius: '20px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              textAlign: 'left',
              width: '100%',
              opacity: loading ? 0.7 : 1
            }}
          >
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ color: 'var(--accent)' }}><Mail size={24} /></div>
              <div>
                <p style={{ fontWeight: '700', fontSize: '1rem' }}>Enable Email 2FA</p>
                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Receive codes via email</p>
              </div>
            </div>
            {loading ? <Loader2 className="animate-spin" size={18} color="#94a3b8" /> : <ArrowRight size={18} color="#94a3b8" />}
          </motion.button>

          <button
            onClick={() => setStep('totp_setup')}
            disabled={loading}
            style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem', marginTop: '0.5rem' }}
          >
            Skip to Authenticator App
          </button>
        </div>
      )}

      {step === 'totp_setup' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <motion.button
            whileHover={{ x: 5 }}
            onClick={startTotpSetup}
            disabled={loading}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1.25rem',
              borderRadius: '20px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              textAlign: 'left',
              width: '100%',
              opacity: loading ? 0.7 : 1
            }}
          >
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ color: 'var(--primary)' }}><Smartphone size={24} /></div>
              <div>
                <p style={{ fontWeight: '700', fontSize: '1rem' }}>Setup Authenticator</p>
                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Use Google Authenticator or Authy</p>
              </div>
            </div>
            {loading ? <Loader2 className="animate-spin" size={18} color="#94a3b8" /> : <ArrowRight size={18} color="#94a3b8" />}
          </motion.button>

          <button
            onClick={onComplete}
            disabled={loading}
            style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem', marginTop: '0.5rem' }}
          >
            Skip and Finish
          </button>
        </div>
      )}


      {step === 'totp_qr_show' && (
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.5rem' }}>
            Scan this QR code with your authenticator app.
          </p>

          {totpData?.data.qr_code && (
            <div style={{
              background: 'white',
              padding: '1rem',
              borderRadius: '16px',
              display: 'inline-block',
              marginBottom: '1.5rem',
              border: '1px solid #e2e8f0'
            }}>
              <img
                src={totpData.data.qr_code.startsWith('data:') ? totpData.data.qr_code : `data:image/png;base64,${totpData.data.qr_code}`}
                alt="QR Code"
                style={{ display: 'block', width: '180px', height: '180px' }}
              />
            </div>
          )}

          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Unable to scan? Use this secret:</p>
            <code style={{ background: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '1rem', fontWeight: '700', letterSpacing: '0.1em' }}>
              {totpData?.data?.secret}
            </code>
          </div>
          <button
            type="submit"
            disabled={loading || otp.join('').length < 6}
            style={{
              background: 'var(--primary)',
              color: 'white',
              padding: '1rem',
              borderRadius: '16px',
              fontWeight: '700',
              opacity: (loading || otp.join('').length < 6) ? 0.6 : 1
            }}
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Continue'}
          </button>
        </div>
      )}

      {step === 'totp_verify' && (
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.5rem' }}>
            Enter the 6-digit code from your authenticator app.
          </p>

          <form onSubmit={verifyTotp} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  id={`totp-otp-${idx}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  autoFocus={idx === 0}
                  style={{
                    width: '40px',
                    height: '50px',
                    textAlign: 'center',
                    fontSize: '1.2rem',
                    fontWeight: '700',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0'
                  }}
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={loading || otp.join('').length < 6}
              style={{
                background: 'var(--primary)',
                color: 'white',
                padding: '1rem',
                borderRadius: '16px',
                fontWeight: '700',
                opacity: (loading || otp.join('').length < 6) ? 0.6 : 1
              }}
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'Verify and Enable'}
            </button>
          </form>
        </div>
      )}

    </div>
  );
};

export default SecurityOnboarding;
