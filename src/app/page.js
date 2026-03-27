'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { LogIn, LogOut, Heart, Shield, Globe, Users, ArrowRight, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Home() {
  const { user, setIsAuthOpen, logout, loading } = useAuth();

  if (loading) return null;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      {/* Navbar */}
      <nav className="glass-effect" style={{
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        background: 'rgba(255, 255, 255, 0.8)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: '800', fontSize: '1.35rem', color: 'var(--primary)' }}>
          <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '12px', color: 'white', display: 'flex' }}>
            <Heart size={20} fill="currentColor" />
          </div>
          KindHeart
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--primary)', color: 'white', padding: '0.6rem 1.2rem', borderRadius: '14px', fontSize: '0.9rem', fontWeight: '700' }}>
                <LayoutDashboard size={18} /> Dashboard
              </Link>
              <button 
                onClick={logout}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f1f5f9', color: '#475569', padding: '0.6rem 1.2rem', borderRadius: '14px', fontSize: '0.9rem', fontWeight: '600' }}
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          ) : (
            <>
              <button 
                onClick={() => setIsAuthOpen(true)}
                style={{ color: 'var(--foreground)', fontWeight: '600', fontSize: '0.95rem' }}
              >
                Sign In
              </button>
              <button 
                onClick={() => setIsAuthOpen(true)}
                style={{ background: 'var(--primary)', color: 'white', padding: '0.7rem 1.4rem', borderRadius: '14px', fontWeight: '700', boxShadow: '0 4px 14px 0 rgba(2, 169, 92, 0.3)' }}
              >
                Get Started
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: '6rem 2rem',
        textAlign: 'center',
        background: 'radial-gradient(circle at top center, rgba(2, 169, 92, 0.08) 0%, transparent 60%)' 
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            background: '#effaf5', 
            color: 'var(--primary)', 
            padding: '0.5rem 1rem', 
            borderRadius: '100px', 
            fontSize: '0.9rem', 
            fontWeight: '700',
            marginBottom: '2rem'
          }}>
            <span style={{ position: 'relative', display: 'flex', height: '8px', width: '8px' }}>
              <span style={{ animate: 'ping', position: 'absolute', display: 'inline-flex', height: '100%', width: '100%', borderRadius: '9999px', background: 'var(--primary)', opacity: 0.75 }}></span>
              <span style={{ position: 'relative', display: 'inline-flex', borderRadius: '9999px', height: '8px', width: '8px', background: 'var(--primary)' }}></span>
            </span>
            Trusted by 50,000+ donors
          </div>

          <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.2rem)', fontWeight: '900', lineHeight: 1.1, marginBottom: '1.5rem', color: '#0f172a' }}>
            Crowdfunding for the <br />
            <span style={{ color: 'var(--primary)' }}>people and causes</span> you care about
          </h1>
          <p style={{ maxWidth: '650px', margin: '0 auto 3rem', fontSize: '1.2rem', color: '#475569', lineHeight: 1.6 }}>
            Start a GoFundMe for a friend, family member, or yourself. Join our community of giving and make a difference today.
          </p>
          
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', alignItems: 'center' }}>
            <button style={{ 
              background: 'var(--primary)', 
              color: 'white', 
              padding: '1.2rem 2.5rem', 
              borderRadius: '16px', 
              fontWeight: '700', 
              fontSize: '1.15rem',
              boxShadow: '0 10px 25px -5px rgba(2, 169, 92, 0.4)'
            }}>
              Start a KindHeart
            </button>
            <button style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              color: 'var(--foreground)', 
              fontWeight: '700', 
              fontSize: '1.1rem' 
            }}>
              See how it works <ArrowRight size={20} />
            </button>
          </div>
        </motion.div>

        {/* Features Preview */}
        <div style={{ 
          marginTop: '8rem', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '2.5rem', 
          width: '100%', 
          maxWidth: '1200px' 
        }}>
          {[
            { icon: Shield, title: 'Secure & Trusted', desc: 'Advanced 2FA and identity verification keep your donations and funds safe.' },
            { icon: Users, title: 'Health & Medical', desc: 'Help covers medical bills, surgeries, and recovery costs with community support.' },
            { icon: Globe, title: 'Startup & Innovation', desc: 'Fuel the next big idea with local and global transparency and growth tools.' }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
              style={{ 
                padding: '2.5rem', 
                borderRadius: '32px', 
                textAlign: 'left', 
                background: 'white',
                border: '1px solid #f1f5f9',
                boxShadow: '0 10px 30px -15px rgba(0, 0, 0, 0.05)'
              }}
            >
              <div style={{ 
                width: '56px', 
                height: '56px', 
                background: i === 0 ? '#eff6ff' : i === 1 ? '#effaf5' : '#fef2f2',
                color: i === 0 ? '#3b82f6' : i === 1 ? '#02a95c' : '#ef4444',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem'
              }}>
                <feature.icon size={28} />
              </div>
              <h3 style={{ marginBottom: '0.75rem', fontWeight: '800', color: '#1e293b' }}>{feature.title}</h3>
              <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: 1.6 }}>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '3rem 2rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.95rem', borderTop: '1px solid #f1f5f9', background: '#fcfdfe' }}>
        © 2026 KindHeart Fundraiser Platform. Built for humanity.
      </footer>
    </div>
  );
}
