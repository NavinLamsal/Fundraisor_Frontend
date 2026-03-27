'use client';

import React, { useState } from 'react';
import { Lock, Loader2, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import api from '@/lib/api';

const ResetPasswordForm = ({ email, onBack, onSuccess }) => {
  const [formData, setFormData] = useState({
    otp: '',
    password1: '',
    password2: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password1 !== formData.password2) {
      setError('Passwords do not match');
      return;
    }
    if (formData.otp.length < 6) {
      setError('Enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/users/password/reset/', {
        email,
        otp: formData.otp,
        password1: formData.password1,
        password2: formData.password2
      });
      if (res.success) {
        setSuccess(true);
        setTimeout(() => {
          onSuccess();
        }, 2000);
      }
    } catch (err) {
      setError(err.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
        <div style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
          <CheckCircle size={48} />
        </div>
        <h3 style={{ fontWeight: '800', marginBottom: '0.5rem' }}>Success!</h3>
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
          Your password has been reset successfully. Redirecting to login...
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Create New Password</h3>
        <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>
          Enter the OTP sent to your email and your new password.
        </p>
      </div>

      {error && (
        <div style={{ background: '#fef2f2', color: '#ef4444', padding: '0.75rem', borderRadius: '10px', fontSize: '0.85rem', display: 'flex', gap: '0.5rem' }}>
          <AlertCircle size={16} /> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          name="otp"
          type="text"
          placeholder="6-digit OTP"
          value={formData.otp}
          onChange={handleChange}
          required
          maxLength={6}
          style={{ width: '100%' }}
        />
        <div style={{ position: 'relative' }}>
          <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
          <input
            name="password1"
            type="password"
            placeholder="New Password"
            value={formData.password1}
            onChange={handleChange}
            required
            style={{ width: '100%', paddingLeft: '44px' }}
          />
        </div>
        <div style={{ position: 'relative' }}>
          <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
          <input
            name="password2"
            type="password"
            placeholder="Confirm New Password"
            value={formData.password2}
            onChange={handleChange}
            required
            style={{ width: '100%', paddingLeft: '44px' }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            background: 'var(--primary)',
            color: 'white',
            padding: '1rem',
            borderRadius: '16px',
            fontWeight: '700',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.5rem',
            marginTop: '0.5rem'
          }}
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : 'Reset Password'}
        </button>
      </form>

      <button 
        onClick={onBack}
        style={{ color: '#64748b', fontWeight: '600', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.25rem', justifyContent: 'center' }}
      >
        <ArrowLeft size={16} /> Back to Sign In
      </button>
    </div>
  );
};

export default ResetPasswordForm;
