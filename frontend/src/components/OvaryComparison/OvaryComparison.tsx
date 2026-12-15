import React, { useState, useCallback, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Ovary } from './Ovary';
import { HEALTHY_OVARY, PCOS_OVARY, PART_DATA, PILL_BUTTONS, type PartKey } from './ovaryData';

// ─── Touch-action fix ─────────────────────────────────────────────────────────
// Sets touchAction="pan-y" so vertical swipes still scroll the page while
// horizontal drags rotate the model. Must run after OrbitControls attaches.
function TouchFix(): null {
  const { gl } = useThree();
  useEffect(() => {
    const id = setTimeout(() => {
      gl.domElement.style.touchAction = 'pan-y';
    }, 0);
    return () => clearTimeout(id);
  }, [gl]);
  return null;
}

// ─── Scene ────────────────────────────────────────────────────────────────────
interface SceneProps {
  activePart: PartKey | null;
  onPartHover: (part: PartKey) => void;
  onClearHover: () => void;
}

function Scene({ activePart, onPartHover, onClearHover }: SceneProps): JSX.Element {
  return (
    <>
      <TouchFix />
      <ambientLight intensity={0.65} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[-4, -2, -3]} intensity={0.5} />

      {/* ── Background plane to catch unhandled pointer events ── */}
      <mesh
        onPointerMove={() => onClearHover()}
        onClick={() => onClearHover()}
        position={[0, 0, -10]}
      >
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <Ovary
        config={HEALTHY_OVARY}
        activePart={activePart}
        onPartHover={onPartHover}
        onClearHover={onClearHover}
      />
      <Ovary
        config={PCOS_OVARY}
        activePart={activePart}
        onPartHover={onPartHover}
        onClearHover={onClearHover}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(2 * Math.PI) / 3}
        minAzimuthAngle={-Math.PI / 3}
        maxAzimuthAngle={Math.PI / 3}
      />
    </>
  );
}

// ─── Main exported component ──────────────────────────────────────────────────

export function OvaryComparison(): JSX.Element {
  const [activePart, setActivePart] = useState<PartKey | null>(null);

  const handlePartHover = useCallback((part: PartKey) => {
    setActivePart(part);
  }, []);

  const handleClearHover = useCallback(() => {
    setActivePart(null);
  }, []);

  const info = activePart ? PART_DATA[activePart] : null;

  return (
    <section aria-label="Interactive 3D ovary comparison" style={{ marginTop: '8px' }}>
      {/* ── Hint ─────────────────────────────────────────────────────────── */}
      <p
        style={{
          textAlign: 'center',
          fontSize: '13px',
          color: '#94a3b8',
          marginBottom: '10px',
          userSelect: 'none',
        }}
      >
        Drag sideways to rotate. Hover or tap a part to compare it.
      </p>

      {/* ── Stage ────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'relative',
          background: '#14172b',
          aspectRatio: '16/10',
          minHeight: '260px',
          borderRadius: '14px',
          overflow: 'hidden',
          cursor: activePart ? 'pointer' : 'grab',
        }}
        onPointerLeave={(e) => {
          // Clear on mouse leave but NOT on touch (pointerType === 'touch')
          if (e.pointerType !== 'touch') {
            handleClearHover();
          }
        }}
      >
        {/* Ovary labels */}
        <span
          style={{
            position: 'absolute',
            top: '12px',
            left: '29%',
            transform: 'translateX(-50%)',
            color: '#ffffff',
            fontSize: '16px',
            fontWeight: 700,
            letterSpacing: '0.04em',
            pointerEvents: 'none',
            zIndex: 10,
            textShadow: '0 1px 4px rgba(0,0,0,0.8)',
          }}
        >
          Healthy Ovary
        </span>
        <span
          style={{
            position: 'absolute',
            top: '12px',
            left: '71%',
            transform: 'translateX(-50%)',
            color: '#ffffff',
            fontSize: '16px',
            fontWeight: 700,
            letterSpacing: '0.04em',
            pointerEvents: 'none',
            zIndex: 10,
            textShadow: '0 1px 4px rgba(0,0,0,0.8)',
          }}
        >
          PCOS Ovary
        </span>

        <Canvas
          camera={{ position: [0, 0.4, 7.2], fov: 45 }}
          frameloop="demand"
          dpr={[1, 2]}
          style={{ width: '100%', height: '100%' }}
        >
          <Scene
            activePart={activePart}
            onPartHover={handlePartHover}
            onClearHover={handleClearHover}
          />
        </Canvas>
      </div>

      {/* ── Pill buttons ─────────────────────────────────────────────────── */}
      <div
        role="group"
        aria-label="Select a part to compare"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          justifyContent: 'center',
          marginTop: '16px',
        }}
      >
        {PILL_BUTTONS.map(({ key, label }) => {
          const isActive = activePart === key;
          return (
            <button
              key={key}
              id={`ovary-part-btn-${key}`}
              aria-pressed={isActive}
              onMouseEnter={() => handlePartHover(key)}
              onFocus={() => handlePartHover(key)}
              onClick={() => handlePartHover(key)}
              style={{
                padding: '8px 20px',
                borderRadius: '9999px',
                border: `2px solid #667EEA`,
                background: isActive ? '#667EEA' : 'transparent',
                color: isActive ? '#ffffff' : '#667EEA',
                fontWeight: 600,
                fontSize: '13px',
                cursor: 'pointer',
                transition: 'background 0.18s, color 0.18s',
                fontFamily: 'inherit',
                outline: 'none',
              }}
              onKeyUp={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handlePartHover(key);
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* ── Info panel ───────────────────────────────────────────────────── */}
      <div
        aria-live="polite"
        role="region"
        aria-label="Part comparison details"
        style={{
          marginTop: '16px',
          minHeight: '132px',
          border: '1px solid rgba(102,126,234,0.35)',
          borderRadius: '12px',
          padding: '20px 24px',
          background: 'rgba(102,126,234,0.05)',
          transition: 'opacity 0.2s',
        }}
      >
        {info ? (
          <>
            <h4
              style={{
                margin: '0 0 14px 0',
                fontSize: '15px',
                fontWeight: 700,
                color: '#1A1A2E',
              }}
            >
              {info.label}
            </h4>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: '#667EEA',
                    marginBottom: '6px',
                  }}
                >
                  Healthy ovary
                </div>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: '#374151' }}>
                  {info.healthy}
                </p>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: '#cf6f5f',
                    marginBottom: '6px',
                  }}
                >
                  PCOS ovary
                </div>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: '#374151' }}>
                  {info.pcos}
                </p>
              </div>
            </div>
          </>
        ) : (
          <p
            style={{
              margin: 0,
              color: '#94a3b8',
              fontSize: '14px',
              lineHeight: 1.6,
              textAlign: 'center',
              paddingTop: '24px',
            }}
          >
            Choose a part of the ovary to see how the two differ.
          </p>
        )}
      </div>

      {/* ── Footer note ──────────────────────────────────────────────────── */}
      <p
        style={{
          marginTop: '12px',
          fontSize: '11.5px',
          color: '#94a3b8',
          lineHeight: 1.6,
          fontStyle: 'italic',
          textAlign: 'center',
        }}
      >
        This is a simplified illustration. How an ovary looks cannot confirm or rule out PCOS on its
        own, and ultrasound is not used to diagnose PCOS in teenagers.
      </p>
    </section>
  );
}
