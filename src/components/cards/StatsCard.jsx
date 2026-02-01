'use client';

import React from 'react';

export function StatsCard({ icon, number, label, color }) {
  return (
    <div
      style={{
        background: '#111',
        borderRadius: '16px',
        padding: '24px',
        width: '200px',
        textAlign: 'center',
        color: color || '#fff',
        boxShadow: '0 6px 15px rgba(0,0,0,0.4)',
      }}
    >
      <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{icon}</div>
      <div style={{ fontSize: '2rem', fontWeight: '700' }}>{number}</div>
      <div style={{ fontSize: '1rem', opacity: '0.8' }}>{label}</div>
    </div>
  );
}
