'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { User, Mail, Lock, CheckCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Alert from '@/components/ui/Alert';

const RegisterForm = ({ onSuccess, onSignIn }) => {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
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
    if (formData.password !== formData.password2) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await register(formData.name, formData.email, formData.password, formData.password2);
      if (res.user && !res.user.id_verified) {
        onSuccess({ email: res.user.email, type: 'unverified' });
      }
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem 0' }}>
        <div style={{ color: 'var(--primary)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
          <CheckCircle size={64} />
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1rem' }}>Check your email!</h2>
        <p style={{ color: '#64748b', lineHeight: 1.6 }}>
          We've sent a verification code to <strong>{formData.email}</strong>. Please follow the link to complete your registration.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="form-group">
      {error && (
        <Alert type="error">{error}</Alert>
      )}

      <Input
        name="name"
        type="text"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        icon={User}
        required
      />

      <Input
        name="email"
        type="email"
        placeholder="Email address"
        value={formData.email}
        onChange={handleChange}
        icon={Mail}
        required
      />

      <Input
        name="password"
        type="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        icon={Lock}
        required
      />

      <Input
        name="password2"
        type="password"
        placeholder="Confirm Password"
        value={formData.password2}
        onChange={handleChange}
        icon={Lock}
        required
      />

      <Button
        type="submit"
        loading={loading}
        style={{ marginTop: '0.5rem' }}
      >
        Create Account
      </Button>
    </form>
  );
};

export default RegisterForm;
