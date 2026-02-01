'use client';

import React from 'react';

export function SectionSeparator({ icon }) {
  return (
    <div style={{ textAlign: 'center', margin: '32px 0' }}>
      <span
        style={{
          fontSize: '2rem',
          padding: '0 12px',
          color: '#4ac6ff',
        }}
      >
        {icon}
      </span>
      <hr
        style={{
          border: 'none',
          borderTop: '2px solid #444',
          marginTop: '-8px',
        }}
      />
    </div>
  );
}
