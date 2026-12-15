import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Phone, MapPin, Play } from 'lucide-react';
import { BRAND, HOME_PILLARS, SERVICES, TIKTOK_HIGHLIGHTS } from '../data/siteData';
import EditorialVisual from '../components/EditorialVisual';

export default function HomePage() {
  const featuredServices = SERVICES.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="hero-dark">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow" style={{ color: '#FFFFFF' }}>
              <span className="eyebrow-dot" />
              {BRAND.amharicName} · {BRAND.handle}
            </span>

            <h1 className="hero-title">
              Tailored Car <span className="hero-title-accent">Interiors.</span> Built Stitch by
              Stitch.
            </h1>

            <p className="hero-subtitle">
              Addis Ababa’s dedicated automotive upholstery studio—crafting custom seat covers,
              headliners, door panels, and complete cabin transformations around Summit Figa.
            </p>

            <div className="hero-cta-row">
              <Link to="/services" className="btn btn-yellow">
                Explore Services
                <ArrowRight size={17} />
              </Link>
              <a
                href={BRAND.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-light"
              >
                <Play size={15} />
                Watch Builds on TikTok
              </a>
            </div>

            <div className="hero-meta-bar">
              <div className="hero-meta-item">
                <span className="hero-meta-label">Workshop Location</span>
                <span className="hero-meta-value" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={14} color="#FFD400" />
                  Summit Figa, Addis Ababa
                </span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-label">Call Directly</span>
                <span className="hero-meta-value" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {BRAND.phones.map((phone) => (
                    <a key={phone.display} href={phone.href} style={{ color: '#FFFFFF' }}>
                      {phone.display}
                    </a>
                  ))}
                </span>
              </div>
            </div>
          </div>

          <EditorialVisual variant="hero" />
        </div>
      </section>

      <div className="stitch-rule" />

      {/* Craftsmanship Pillars (White Section) */}
      <section className="section-light">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                The Elu Standard
              </span>
              <h2 className="section-title">Precision Upholstery Without Shortcuts</h2>
            </div>
            <p className="section-lead">
              Whether restoring a worn daily driver or redesigning a full cabin, every seam is
              patterned to fit tightly and endure everyday use.
            </p>
          </div>

          <div className="grid-3">
            {HOME_PILLARS.map((pillar) => (
              <article key={pillar.index} className="card-light">
                <span className="card-index">{pillar.index}</span>
                <h3 className="card-title">{pillar.title}</h3>
                <p className="card-copy">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services Preview (Black Section) */}
      <section className="section-dark">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Core Services
              </span>
              <h2 className="section-title">What We Build in the Bay</h2>
            </div>
            <Link to="/services" className="btn btn-outline-light">
              View All 6 Services
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {featuredServices.map((service) => (
              <article key={service.id} className="card-dark">
                <span className="card-index">{service.index}</span>
                <div>
                  <h3 className="card-title">{service.title}</h3>
                  <p style={{ fontSize: '0.84rem', color: '#FFD400', marginTop: '4px' }}>
                    {service.amharicTitle}
                  </p>
                </div>
                <p className="card-copy">{service.summary}</p>
                <ul className="card-list">
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <span className="check-dot" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TikTok Workshop Spotlight (Off-White Section) */}
      <section className="section-offwhite">
        <div className="container">
          <div className="media-split">
            <EditorialVisual variant="detail" />

            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Live From TikTok · {BRAND.handle}
              </span>
              <h2 className="section-title" style={{ marginBottom: '16px' }}>
                See Real Builds Before You Book
              </h2>
              <p className="section-lead" style={{ marginBottom: '28px' }}>
                Follow <strong>{BRAND.handle}</strong> ({BRAND.amharicName}) on TikTok for daily
                workshop reels—real seat transformations, headliner refits, and finished customer
                interiors straight from Summit Figa.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
                {TIKTOK_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.tag}
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E5E5',
                      borderLeft: '3px solid #FFD400',
                      borderRadius: '8px',
                      padding: '16px 18px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        color: '#525252',
                        marginBottom: '4px',
                      }}
                    >
                      {item.tag}
                    </div>
                    <div style={{ fontWeight: 700, marginBottom: '4px' }}>{item.title}</div>
                    <div style={{ fontSize: '0.9rem', color: '#525252' }}>{item.detail}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <a
                  href={BRAND.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-black"
                >
                  Open {BRAND.handle} on TikTok
                  <ArrowUpRight size={16} />
                </a>
                <Link to="/about" className="btn btn-outline-dark">
                  About Our Workshop
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Booking Strip */}
      <section className="section-light" style={{ padding: '64px 0', borderTop: '1px solid #E5E5E5' }}>
        <div
          className="container"
          style={{
            backgroundColor: '#0A0A0A',
            color: '#FFFFFF',
            borderRadius: '16px',
            padding: '44px 36px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            borderBottom: '4px solid #FFD400',
          }}
        >
          <div>
            <span className="eyebrow" style={{ color: '#FFD400' }}>
              <span className="eyebrow-dot" />
              Book Your Interior Slot
            </span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', marginTop: '10px' }}>
              Ready to Refresh Your Vehicle Cabin?
            </h2>
            <p style={{ color: '#A3A3A3', marginTop: '8px', maxWidth: '560px' }}>
              Visit us around Summit Figa, Addis Ababa, or call our workshop directly for material
              samples and quotes.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {BRAND.phones.map((phone, idx) => (
              <a
                key={phone.display}
                href={phone.href}
                className={idx === 0 ? 'btn btn-yellow' : 'btn btn-outline-light'}
              >
                <Phone size={16} />
                {phone.display}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
