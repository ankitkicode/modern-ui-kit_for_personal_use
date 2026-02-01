'use client';

import React, { useEffect, useRef, useState } from 'react';
import createGlobe from 'cobe';

// Helper: convert lat/lng → screen coords
function project(lat, lon, radius, width, height) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta)) + width / 2;
  const y = radius * Math.cos(phi) + height / 2;
  return [x, y];
}

export default function GlobeDynamic({
  globeSize = '100%',              // size style
  rotationSpeed = 0.003,           // globe rotation
  baseColor = [0.4, 0.65, 1],      // ocean/earth
  glowColor = [0.3, 0.6, 0.9],     // glow
  markerData = [],                 // markers array: { city, lat, lon, color, info }
}) {
  const canvasRef = useRef(null);
  const [size, setSize] = useState([0, 0]);
  const [hovered, setHovered] = useState(null);
  const [clickedMarker, setClickedMarker] = useState(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    let width = 0;

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth;
        setSize([width, width]);
      }
    };

    window.addEventListener('resize', onResize);
    onResize();

    let phi = 0;
    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.25,
      dark: 1,
      scale: 1.1,
      diffuse: 1.2,
      mapSamples: 40000,
      mapBrightness: 6,
      baseColor,
      markerColor: [1, 0, 0],   // not used for HTML markers
      glowColor,
      markers: [],              // no internal markers
      onRender: (state) => {
        state.phi = phi;
        phi += rotationSpeed;
      },
    });

    return () => {
      globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, [baseColor, glowColor, rotationSpeed]);

  const [width, height] = size;
  const radius = width / 2;

  return (
    <div
      style={{
        position: 'relative',
        width: globeSize,
        paddingTop: globeSize,
      }}
    >
      {/* Globe Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
      />

      {/* Markers Overlay */}
      {width > 0 &&
        markerData.map((m, i) => {
          const [x, y] = project(m.lat, m.lon, radius, width, height);
          return (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setClickedMarker(i)}
              style={{
                position: 'absolute',
                left: x - 8,
                top: y - 8,
                width: 16,
                height: 16,
                background: hovered === i ? 'yellow' : m.color || 'red',
                borderRadius: '50%',
                cursor: 'pointer',
                border: '2px solid white',
              }}
            />
          );
        })}

      {/* Info Panel */}
      {clickedMarker !== null && (
        <div
          style={{
            position: 'absolute',
            bottom: 10,
            left: 10,
            padding: '8px',
            background: 'rgba(0,0,0,0.8)',
            color: 'white',
            borderRadius: '4px',
          }}
        >
          {markerData[clickedMarker].city}: {markerData[clickedMarker].info}
        </div>
      )}
    </div>
  );
}
