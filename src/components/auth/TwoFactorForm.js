'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { ShieldCheck, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

const TwoFactorForm = ({ data, onBack, onSuccess }) => {
  const router = useRouter();
  const { user, setUser, setIsAuthOpen, resendOtp } = useAuth();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [trustDevice, setTrustDevice] = useState(false);

  const handleChange = (index, value) => {
    if (value.length > 1) value = value.slice(-1);
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length < 6) return;

    setLoading(true);
    setError(null);

    let endpoint = data.method === 'totp' ? '/auth/totp/verify/' : '/auth/2fa/verify/';
    if (data.type === 'email_verification' || data.type === 'register_email_verification') {
      endpoint = '/users/otp/verify/';
    }

    try {
      const res = await api.post(endpoint, {
        temp_token: data.temp_token,
        otp: otpValue,
        trust_device: trustDevice
      });
      if (res.success) {
        if (data.type === 'register_email_verification' || data.type === 'email_verification') {
          user.is_email_verified = true;
          setUser(user);
          onSuccess();
        }

        localStorage.setItem('access_token', res.data.token.access);
        localStorage.setItem('refresh_token', res.data.token.refresh);
        if (res.data.device_token) {
          localStorage.setItem('device_token', res.data.device_token);
        }
        setUser(res.data.user);
        setIsAuthOpen(false);
        router.push('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Invalid verification code');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await resendOtp()
      if (res.success) {
        setError(null);
      }
    } catch (err) {
      setError(err.message || 'Failed to resend OTP');
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <button
        onClick={onBack}
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', opacity: 0.6, marginBottom: '0.5rem' }}
      >
        <ArrowLeft size={16} /> Back to login
      </button>

      <div>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>
          {(data.type === 'email_verification' || data.type === 'register_email_verification') ? 'Email Verification' : (data.method === 'totp' ? 'Authenticator App' : '2FA Verification')}
        </h3>

        <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>
          {(data.type === 'email_verification' || data.type === 'register_email_verification')
            ? `We sent a code to ${data.email}. Enter it to verify your account.`
            : (data.method === 'totp'
              ? 'Enter the 6-digit code from your authenticator app.'
              : 'We just sent a code to your email. Enter it below.')}
        </p>
      </div>

      {error && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid var(--error)',
          padding: '0.75rem',
          borderRadius: '8px',
          color: 'var(--error)',
          fontSize: '0.85rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
          {otp.map((digit, idx) => (
            <input
              key={idx}
              id={`otp-${idx}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              autoFocus={idx === 0}
              style={{
                width: '45px',
                height: '55px',
                textAlign: 'center',
                fontSize: '1.25rem',
                fontWeight: '700',
                borderRadius: '12px'
              }}
            />
          ))}
        </div>

        {(data.type === 'email_verification' || data.type === 'register_email_verification') ?
          <button onClick={handleResendOtp}>Resend OTP</button>
          : (
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.9rem', opacity: 0.8 }}>
              <input
                type="checkbox"
                checked={trustDevice}
                onChange={(e) => setTrustDevice(e.target.checked)}
                style={{ width: '18px', height: '18px' }}
              />
              Trust this device for 30 days
            </label>
          )}

        <button
          type="submit"
          disabled={loading || otp.join('').length < 6}
          style={{
            background: 'var(--primary)',
            color: 'white',
            padding: '0.875rem',
            borderRadius: '8px',
            fontWeight: '600',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.5rem',
            opacity: otp.join('').length < 6 ? 0.5 : 1
          }}
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : 'Verify & Sign In'}
        </button>
      </form>
    </div>
  );
};

export default TwoFactorForm;
