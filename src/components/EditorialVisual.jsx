export default function EditorialVisual({ variant = 'hero' }) {
  if (variant === 'hero') {
    return (
      <div
        className="hero-media-frame"
        style={{
          padding: '28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background:
            'radial-gradient(circle at 80% 20%, rgba(255, 212, 0, 0.12), transparent 45%), #111111',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#A3A3A3',
            }}
          >
            ELU TAPISERY · CABIN SPEC 01
          </span>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: '999px',
              backgroundColor: '#FFD400',
              color: '#0A0A0A',
            }}
          >
            DIAMOND QUILT
          </span>
        </div>

        <svg
          viewBox="0 0 440 220"
          role="img"
          aria-label="Precision diamond-quilted automotive upholstery pattern diagram"
          style={{ width: '100%', height: 'auto', margin: '12px 0' }}
        >
          <defs>
            <pattern id="diamondStitch" width="44" height="44" patternUnits="userSpaceOnUse">
              <path
                d="M 22 0 L 44 22 L 22 44 L 0 22 Z"
                fill="none"
                stroke="#2E2E2E"
                strokeWidth="1.2"
              />
              <path
                d="M 22 4 L 40 22 L 22 40 L 4 22 Z"
                fill="none"
                stroke="#FFD400"
                strokeWidth="0.9"
                strokeDasharray="3 3"
              />
              <circle cx="22" cy="22" r="1.5" fill="#FFFFFF" />
            </pattern>
          </defs>
          <rect
            x="16"
            y="12"
            width="408"
            height="196"
            rx="14"
            fill="url(#diamondStitch)"
            stroke="#404040"
            strokeWidth="1.5"
          />
          <rect
            x="28"
            y="24"
            width="384"
            height="172"
            rx="10"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeDasharray="6 4"
            strokeWidth="1.2"
          />
          <line x1="120" y1="24" x2="120" y2="196" stroke="#FFD400" strokeWidth="1.5" />
          <line x1="320" y1="24" x2="320" y2="196" stroke="#FFD400" strokeWidth="1.5" />
        </svg>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
            borderTop: '1px solid #262626',
            paddingTop: '14px',
          }}
        >
          <div>
            <div style={{ fontSize: '0.68rem', color: '#A3A3A3', textTransform: 'uppercase' }}>
              Stitch Pitch
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#FFFFFF' }}>4.5 mm</div>
          </div>
          <div>
            <div style={{ fontSize: '0.68rem', color: '#A3A3A3', textTransform: 'uppercase' }}>
              Backing
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#FFFFFF' }}>10 mm Foam</div>
          </div>
          <div>
            <div style={{ fontSize: '0.68rem', color: '#A3A3A3', textTransform: 'uppercase' }}>
              Thread
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#FFD400' }}>Contrast</div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'detail') {
    return (
      <div
        className="media-box"
        style={{
          padding: '28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0A0A0A',
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#FFD400',
            }}
          >
            TRIM & STEERING SPEC
          </span>
          <span style={{ fontSize: '0.78rem', color: '#A3A3A3' }}>@elu_tapisery</span>
        </div>

        <svg
          viewBox="0 0 420 220"
          role="img"
          aria-label="Steering wheel wrap and double-seam stitch geometry diagram"
          style={{ width: '100%', height: 'auto' }}
        >
          <circle cx="130" cy="110" r="76" fill="none" stroke="#FFFFFF" strokeWidth="18" />
          <circle cx="130" cy="110" r="76" fill="none" stroke="#141414" strokeWidth="12" />
          <circle
            cx="130"
            cy="110"
            r="76"
            fill="none"
            stroke="#FFD400"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <rect x="125" y="25" width="10" height="18" rx="2" fill="#FFD400" />
          <line x1="65" y1="110" x2="195" y2="110" stroke="#404040" strokeWidth="10" />
          <line x1="130" y1="110" x2="130" y2="178" stroke="#404040" strokeWidth="10" />
          <circle cx="130" cy="110" r="24" fill="#1A1A1A" stroke="#FFFFFF" strokeWidth="1.5" />

          <rect
            x="244"
            y="42"
            width="156"
            height="136"
            rx="10"
            fill="#141414"
            stroke="#2E2E2E"
            strokeWidth="1.5"
          />
          <line x1="262" y1="74" x2="382" y2="74" stroke="#FFFFFF" strokeWidth="1.5" />
          <line
            x1="262"
            y1="84"
            x2="382"
            y2="84"
            stroke="#FFD400"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <line
            x1="262"
            y1="138"
            x2="382"
            y2="138"
            stroke="#FFD400"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <line x1="262" y1="148" x2="382" y2="148" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="262" y="114" fill="#FFFFFF" fontSize="12" fontWeight="700">
            FRENCH DOUBLE-SEAM
          </text>
        </svg>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.82rem',
            color: '#A3A3A3',
            borderTop: '1px solid #262626',
            paddingTop: '14px',
          }}
        >
          <span>Hand-Laced Grip Fitment</span>
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Summit Figa Bay</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="media-box"
      style={{
        padding: '28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#0A0A0A',
        color: '#FFFFFF',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#FFD400',
          }}
        >
          WORKSHOP TAILORING
        </span>
        <span style={{ fontSize: '0.78rem', color: '#A3A3A3' }}>ኤሉ ታፒሴሪ</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', margin: '18px 0' }}>
        {[
          { label: '01 · Pattern Drafting', spec: 'Vehicle-Specific Templates' },
          { label: '02 · Bolster Rebuild', spec: 'High-Density Foam Core' },
          { label: '03 · Walking-Foot Stitch', spec: 'Heavy Bonded Nylon Thread' },
          { label: '04 · Final Tension Check', spec: 'Crease-Free Installation' },
        ].map((row) => (
          <div
            key={row.label}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 14px',
              backgroundColor: '#141414',
              border: '1px solid #262626',
              borderLeft: '3px solid #FFD400',
              borderRadius: '6px',
              gap: '12px',
            }}
          >
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{row.label}</span>
            <span style={{ color: '#A3A3A3', fontSize: '0.82rem' }}>{row.spec}</span>
          </div>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.82rem',
          color: '#A3A3A3',
          borderTop: '1px solid #262626',
          paddingTop: '14px',
        }}
      >
        <span>Addis Ababa, Ethiopia</span>
        <span style={{ color: '#FFD400', fontWeight: 600 }}>Mon – Sat</span>
      </div>
    </div>
  );
}
