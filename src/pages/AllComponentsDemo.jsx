'use client';

import React from 'react';
import GlobeDynamic from '../components/globe/GlobeDynamic';
import { HeroBanner } from '../components/buttons/HeroBanner';
import { StatsCard } from '../components/cards/StatsCard';
import { FeatureBox } from '../components/cards/FeatureBox';
import { GlowingButton } from '../components/buttons/GlowingButton';

// Reusable Components



function ColorDivider({ color = '#fff', thickness = '4px' }) {
  return (
    <div
      style={{
        height: thickness,
        backgroundColor: color,
        width: '60px',
        margin: '32px auto',
        borderRadius: '4px',
      }}
    />
  );
}





function InfoTooltip({ text }) {
  return (
    <div
      style={{
        padding: '8px 12px',
        background: 'rgba(0,0,0,0.85)',
        color: 'white',
        borderRadius: '6px',
        fontSize: '0.9rem',
        display: 'inline-block',
        marginTop: '8px',
      }}
    >
      {text}
    </div>
  );
}

// Main demo page

export default function AllComponentsDemo() {
  return (
    <div style={{ background: '#0a0a0a', padding: '20px 0', color: 'white' }}>
      {/* HERO */}
      <HeroBanner
        title="Ultimate UI Component Showcase"
        subtitle="Explore all components in one page"
      />

      {/* STATS SECTION */}
      <div style={{ display: 'flex', gap: '18px', justifyContent: 'center' }}>
        <StatsCard icon="🌍" number="3.4M" label="Global Visits" color="#4ac6ff" />
        <StatsCard icon="✨" number="8.9K" label="Active Users" color="#76ff03" />
        <StatsCard icon="🚀" number="120+" label="Projects Done" color="#ff4d4d" />
      </div>

      <ColorDivider color="#4ac6ff" />

      {/* FEATURE BOXES */}
      <div style={{ display: 'flex', gap: '18px', justifyContent: 'center' }}>
        <FeatureBox number="01" title="Interactive Globes" description="3D world with interactions" />
        <FeatureBox number="02" title="Stats Overview" description="Show site statistics easily" />
        <FeatureBox number="03" title="Reusable UI Blocks" description="Cards, buttons & more" />
      </div>

      <ColorDivider color="#76ff03" />

      {/* GLOBE CARDS */}

      {/* Red Theme */}
      <div
        style={{
          background: 'linear-gradient(145deg, #200, #600)',
          borderRadius: '20px',
          padding: '24px',
          margin: '40px auto',
          maxWidth: '700px',
        }}
      >
        <h2 style={{ color: '#ff4d4d', textAlign: 'center' }}>🔥 Red Globe</h2>
        <GlobeDynamic
          globeSize="100%"
          rotationSpeed={0.004}
          baseColor={[0.2, 0.05, 0.05]}
          glowColor={[1, 0.2, 0.2]}
          markerData={[]}
        />
      </div>

      {/* Green Theme */}
      <div
        style={{
          background: 'linear-gradient(145deg, #013220, #0a6f3d)',
          borderRadius: '20px',
          padding: '24px',
          margin: '40px auto',
          maxWidth: '700px',
        }}
      >
        <h2 style={{ color: '#9aff87', textAlign: 'center' }}>🍃 Green Globe</h2>
        <GlobeDynamic
          globeSize="100%"
          rotationSpeed={0.004}
          baseColor={[0.05, 0.2, 0.05]}
          glowColor={[0.4, 1, 0.3]}
          markerData={[]}
        />
      </div>

      {/* Blue Theme */}
      <div
        style={{
          background: 'linear-gradient(145deg, #001f3f, #004080)',
          borderRadius: '20px',
          padding: '24px',
          margin: '40px auto',
          maxWidth: '700px',
        }}
      >
        <h2 style={{ color: '#7ad1ff', textAlign: 'center' }}>💧 Blue Globe</h2>
        <GlobeDynamic
          globeSize="100%"
          rotationSpeed={0.004}
          baseColor={[0.05, 0.15, 0.4]}
          glowColor={[0.3, 0.6, 1]}
          markerData={[]}
        />
      </div>

      {/* Purple Theme */}
      <div
        style={{
          background: 'linear-gradient(145deg, #210024, #60008a)',
          borderRadius: '20px',
          padding: '24px',
          margin: '40px auto',
          maxWidth: '700px',
        }}
      >
        <h2 style={{ color: '#d48cff', textAlign: 'center' }}>🌌 Purple Globe</h2>
        <GlobeDynamic
          globeSize="100%"
          rotationSpeed={0.004}
          baseColor={[0.2, 0.05, 0.3]}
          glowColor={[0.8, 0.3, 1]}
          markerData={[]}
        />
      </div>

      {/* CALL TO ACTION */}
      <div style={{ textAlign: 'center', margin: '50px 0' }}>
        <GlowingButton text="Try This UI" onClick={() => alert('Let’s build! 🚀')} />
        <InfoTooltip text="Experiment with components above!" />
      </div>
    </div>
  );
}
