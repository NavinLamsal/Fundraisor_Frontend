'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { User, Mail, Shield, Camera, Loader2, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    
    // Simulate API call for now or integrate with backend
    try {
      // await api.put('/users/profile/', formData);
      setUser({ ...user, ...formData });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px' }}>
      <div style={{ background: 'white', padding: '3rem', borderRadius: '32px', border: '1px solid #f1f5f9' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '3rem' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ 
              width: '100px', 
              height: '100px', 
              borderRadius: '30px', 
              background: '#effaf5', 
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.5rem',
              fontWeight: '900',
              border: '2px solid #d1fae5'
            }}>
              {formData.name.charAt(0)}
            </div>
            <button style={{ 
              position: 'absolute', 
              bottom: '-5px', 
              right: '-5px', 
              background: 'white', 
              color: '#64748b', 
              padding: '0.5rem', 
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              border: '1px solid #e2e8f0'
            }}>
              <Camera size={16} />
            </button>
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Account Profile</h2>
            <p style={{ color: '#64748b' }}>Update your personal information and public presence.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#475569' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  style={{ width: '100%', paddingLeft: '44px' }}
                />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#475569' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  style={{ width: '100%', paddingLeft: '44px' }}
                />
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem', gap: '1rem', alignItems: 'center' }}>
            {success && (
              <motion.div 
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
              >
                <CheckCircle size={18} /> Changes saved!
              </motion.div>
            )}
            <button 
              type="submit"
              disabled={loading}
              style={{ 
                background: 'var(--primary)', 
                color: 'white', 
                padding: '0.85rem 2rem', 
                borderRadius: '14px', 
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>

      <div style={{ marginTop: '2rem', background: '#effaf5', padding: '1.5rem 2rem', borderRadius: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #d1fae5' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ color: 'var(--primary)' }}><Shield size={24} /></div>
          <div>
            <p style={{ fontWeight: '700', color: '#065f46' }}>Privacy Settings</p>
            <p style={{ fontSize: '0.85rem', color: '#02a95c', opacity: 0.8 }}>Your profile information is only visible to campaign organizers.</p>
          </div>
        </div>
        <button style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.9rem' }}>Manage Privacy</button>
      </div>
    </div>
  );
}
