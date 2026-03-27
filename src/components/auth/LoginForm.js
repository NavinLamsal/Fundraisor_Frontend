'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Mail, Lock } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Alert from '@/components/ui/Alert';

const LoginForm = ({ onSuccess, onRegister, onForgetPassword }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await login(email, password);
      if (res.user && !res.user.id_verified) {
        onSuccess({ email: email, type: 'unverified' });
        return;
      } else {
        onSuccess(res);
      }
    } catch (err) {
      console.error(err);
      if (err.response?.data?.status === 'not_verified') {
        onSuccess({ email: email, type: 'not_verified' });
        return;
      }
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-group">
      <p style={{ opacity: 0.7, fontSize: '0.9rem', marginBottom: '0.5rem' }}>
        Enter your credentials to access your account.
      </p>

      {error && (
        <Alert type="error">{error}</Alert>
      )}

      <Input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        icon={Mail}
        required
      />

      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        icon={Lock}
        required
      >
        <button
          type="button"
          onClick={onForgetPassword}
          style={{
            position: 'absolute',
            right: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '0.75rem',
            fontWeight: '600',
            color: 'var(--primary)',
            opacity: 0.8
          }}
        >
          Forgot?
        </button>
      </Input>

      <Button
        type="submit"
        loading={loading}
        style={{ marginTop: '0.5rem' }}
      >
        Sign In
      </Button>

      <div style={{ textAlign: 'center', fontSize: '0.85rem', opacity: 0.6 }}>
        Don't have an account? <button 
          type="button"
          onClick={onRegister} 
          style={{
            fontSize: '0.75rem',
            fontWeight: '600',
            color: 'var(--primary)',
            marginLeft: '0.25rem'
          }}
        >
          Register
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
