'use client';

import React from 'react';
import GlobeDynamic from '../components/globe/GlobeDynamic';

export default function GlobDdemos() {
  const emptyMarkers = [];

  return (
    <div
      style={{
        background: '#0a0a0a',
        padding: '40px 20px',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        gap: '40px',
        alignItems: 'center',
      }}
    >
      <h1
        style={{
          fontSize: '2.8rem',
          fontWeight: '700',
          textAlign: 'center',
          marginBottom: '10px',
        }}
      >
        Welcome to the Interactive Globe Demos
      </h1>

      {/* — Red Theme Globe Card */}
      <div
        style={{
          background: 'linear-gradient(145deg, #200, #600)',
          borderRadius: '24px',
          padding: '24px',
          width: '100%',
          maxWidth: '700px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        }}
      >
        <h2
          style={{
            fontSize: '1.8rem',
            fontWeight: '600',
            textAlign: 'center',
            marginBottom: '12px',
            color: '#ff4d4d',
          }}
        >
          🔥 Red Glow Globe
        </h2>

        <GlobeDynamic
          globeSize="100%"
          rotationSpeed={0.004}
          baseColor={[0.2, 0.05, 0.05]}
          glowColor={[1, 0.2, 0.2]}
          markerData={emptyMarkers}
        />
      </div>

      {/* — Green Theme Globe Card */}
      <div
        style={{
          background: 'linear-gradient(145deg, #013220, #0a6f3d)',
          borderRadius: '24px',
          padding: '24px',
          width: '100%',
          maxWidth: '700px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        }}
      >
        <h2
          style={{
            fontSize: '1.8rem',
            fontWeight: '600',
            textAlign: 'center',
            marginBottom: '12px',
            color: '#9aff87',
          }}
        >
          🌿 Green Neon Globe
        </h2>

        <GlobeDynamic
          globeSize="100%"
          rotationSpeed={0.004}
          baseColor={[0.05, 0.2, 0.05]}
          glowColor={[0.4, 1, 0.3]}
          markerData={emptyMarkers}
        />
      </div>

      {/* — Blue Theme Globe Card */}
      <div
        style={{
          background: 'linear-gradient(145deg, #001f3f, #004080)',
          borderRadius: '24px',
          padding: '24px',
          width: '100%',
          maxWidth: '700px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        }}
      >
        <h2
          style={{
            fontSize: '1.8rem',
            fontWeight: '600',
            textAlign: 'center',
            marginBottom: '12px',
            color: '#7ad1ff',
          }}
        >
          💧 Blue Aqua Globe
        </h2>

        <GlobeDynamic
          globeSize="100%"
          rotationSpeed={0.004}
          baseColor={[0.05, 0.15, 0.4]}
          glowColor={[0.3, 0.6, 1]}
          markerData={emptyMarkers}
        />
      </div>

      {/* — Purple Theme Globe Card */}
      <div
        style={{
          background: 'linear-gradient(145deg, #210024, #60008a)',
          borderRadius: '24px',
          padding: '24px',
          width: '100%',
          maxWidth: '700px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        }}
      >
        <h2
          style={{
            fontSize: '1.8rem',
            fontWeight: '600',
            textAlign: 'center',
            marginBottom: '12px',
            color: '#d48cff',
          }}
        >
          🌌 Purple Vibe Globe
        </h2>

        <GlobeDynamic
          globeSize="100%"
          rotationSpeed={0.004}
          baseColor={[0.2, 0.05, 0.3]}
          glowColor={[0.8, 0.3, 1]}
          markerData={emptyMarkers}
        />
      </div>
    </div>
  );
}
