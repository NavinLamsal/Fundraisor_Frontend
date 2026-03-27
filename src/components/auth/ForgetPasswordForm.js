'use client';

import React, { useState } from 'react';
import { Mail, ArrowLeft, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import api from '@/lib/api';

const ForgetPasswordForm = ({ onBack, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/users/password/forget/', { email });
      if (res.success) {
        onSuccess(email);
      }
    } catch (err) {
      setError(err.message || 'Failed to send reset link');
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
        <h3 style={{ fontWeight: '800', marginBottom: '0.5rem' }}>Link Sent!</h3>
        <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>
          We've sent a password reset link to <strong>{email}</strong>. Please check your inbox.
        </p>
        <button 
          onClick={onBack}
          style={{ width: '100%', padding: '0.85rem', background: 'var(--secondary)', borderRadius: '12px', fontWeight: '700' }}
        >
          Back to Login
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.5 }}>
        Enter your email address and we'll send you a link to reset your password.
      </p>

      {error && (
        <div style={{ background: '#fef2f2', color: '#ef4444', padding: '0.75rem', borderRadius: '10px', fontSize: '0.85rem', display: 'flex', gap: '0.5rem' }}>
          <AlertCircle size={16} /> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ position: 'relative' }}>
          <Mail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
          {loading ? <Loader2 className="animate-spin" size={20} /> : 'Send Reset Link'}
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

export default ForgetPasswordForm;
