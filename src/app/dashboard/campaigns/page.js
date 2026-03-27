'use client';

import React from 'react';
import { Plus, Megaphone, MoreVertical, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MyCampaigns() {
  const campaigns = [
    { id: 1, title: 'Medical Relief for Community', status: 'Active', goal: '$10,000', raised: '$6,450', donors: 124, progress: 64 },
    { id: 2, title: 'Education for All Children', status: 'Paused', goal: '$5,000', raised: '$1,200', donors: 45, progress: 24 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Manage Campaigns</h2>
        <button style={{ 
          background: 'var(--primary)', 
          color: 'white', 
          padding: '0.75rem 1.5rem', 
          borderRadius: '14px', 
          fontWeight: '700',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          boxShadow: '0 10px 15px -3px rgba(2, 169, 92, 0.2)'
        }}>
          <Plus size={20} /> Create New
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {campaigns.map((camp) => (
          <motion.div
            key={camp.id}
            whileHover={{ y: -5 }}
            style={{ 
              background: 'white', 
              padding: '2rem', 
              borderRadius: '28px', 
              border: '1px solid #f1f5f9',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: '#effaf5', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Megaphone size={22} />
                </div>
                <div>
                  <h3 style={{ fontWeight: '800', fontSize: '1.1rem' }}>{camp.title}</h3>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    fontWeight: '700', 
                    padding: '0.2rem 0.6rem', 
                    borderRadius: '100px', 
                    background: camp.status === 'Active' ? '#d1fae5' : '#fee2e2',
                    color: camp.status === 'Active' ? '#065f46' : '#991b1b',
                    marginTop: '0.25rem',
                    display: 'inline-block'
                  }}>
                    {camp.status}
                  </span>
                </div>
              </div>
              <button style={{ color: '#94a3b8' }}><MoreVertical size={20} /></button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: '700' }}>
                <span style={{ color: '#64748b' }}>Progress</span>
                <span>{camp.progress}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${camp.progress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  style={{ height: '100%', background: 'var(--primary)', borderRadius: '4px' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '2rem' }}>
              <div>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase' }}>Raised</p>
                <p style={{ fontWeight: '800', fontSize: '1.1rem' }}>{camp.raised}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase' }}>Goal</p>
                <p style={{ fontWeight: '800', fontSize: '1.1rem', color: '#64748b' }}>{camp.goal}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase' }}>Donors</p>
                <p style={{ fontWeight: '800', fontSize: '1.1rem' }}>{camp.donors}</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem' }}>
              <button style={{ flex: 1, background: '#f1f5f9', color: '#475569', padding: '0.75rem', borderRadius: '12px', fontWeight: '700', fontSize: '0.9rem' }}>Edit Details</button>
              <button style={{ background: '#f1f5f9', color: '#475569', padding: '0.75rem', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ExternalLink size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
