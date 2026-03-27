'use client';

import React from 'react';
import { Heart, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import RegisterForm from '@/components/auth/RegisterForm';
import { motion } from 'framer-motion';

export default function RegisterPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
      <nav style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '800', fontSize: '1.25rem', color: 'var(--primary)' }}>
          <Heart size={24} fill="currentColor" />
          KindHeart
        </Link>
      </nav>

      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ 
            width: '100%', 
            maxWidth: '480px', 
            background: 'white', 
            padding: '3rem', 
            borderRadius: '32px', 
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05)',
            border: '1px solid #e2e8f0'
          }}
        >
          <div style={{ marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '1.85rem', fontWeight: '900', color: '#0f172a' }}>Create your account</h1>
            <p style={{ color: '#64748b', marginTop: '0.5rem' }}>Join the community of giving and start making an impact.</p>
          </div>

          <RegisterForm />

          <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.9rem', color: '#64748b' }}>
            Already have an account? <Link href="/" style={{ color: 'var(--primary)', fontWeight: '700' }}>Sign In</Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
