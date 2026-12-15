import { useState } from 'react';
import { Phone, ArrowUpRight } from 'lucide-react';
import { BRAND, SERVICES, PROCESS_STEPS } from '../data/siteData';
import EditorialVisual from '../components/EditorialVisual';

const CATEGORIES = ['All', 'Seating', 'Ceiling & Doors', 'Steering & Trim', 'Restoration'];

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow" style={{ color: '#FFD400' }}>
            <span className="eyebrow-dot" />
            Services · {BRAND.amharicName}
          </span>
          <h1>Custom Automotive Upholstery & Trim</h1>
          <p>
            From tailored seat covers to sagging headliner repairs and hand-stitched steering
            wheels, every build is crafted inside our Summit Figa workshop.
          </p>
        </div>
      </section>

      {/* Filterable Service Catalog */}
      <section className="section-light">
        <div className="container">
          <div className="section-header" style={{ marginBottom: '28px' }}>
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Service Catalog
              </span>
              <h2 className="section-title">Select What Your Cabin Needs</h2>
            </div>
          </div>

          <div className="filter-row" role="tablist" aria-label="Filter services by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-pill${selectedCategory === category ? ' active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {filteredServices.map((service) => (
              <article key={service.id} className="card-light">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="card-index">{service.index}</span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#525252',
                    }}
                  >
                    {service.category}
                  </span>
                </div>

                <div>
                  <h3 className="card-title">{service.title}</h3>
                  <p style={{ fontSize: '0.86rem', color: '#525252', fontWeight: 600, marginTop: '4px' }}>
                    {service.amharicTitle}
                  </p>
                </div>

                <p className="card-copy">{service.summary}</p>

                <ul className="card-list" style={{ marginTop: 'auto', paddingTop: '8px' }}>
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

      {/* Materials & Stitch Options */}
      <section className="section-offwhite">
        <div className="container media-split">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Finishes & Detailing
            </span>
            <h2 className="section-title" style={{ marginBottom: '16px' }}>
              Materials & Stitching Built for Everyday Wear
            </h2>
            <p className="section-lead" style={{ marginBottom: '24px' }}>
              Before cutting begins, you inspect real swatches at our bench so texture, foam
              thickness, and stitch contrast match your taste.
            </p>

            <div className="grid-2" style={{ gap: '16px' }}>
              <div className="card-light" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1.05rem' }}>Leatherette & Perforated Inserts</h3>
                <p className="card-copy" style={{ fontSize: '0.88rem' }}>
                  Smooth matte finishes paired with breathable center inserts for comfort in warm
                  weather.
                </p>
              </div>
              <div className="card-light" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1.05rem' }}>Suede-Feel Headliner Cloth</h3>
                <p className="card-copy" style={{ fontSize: '0.88rem' }}>
                  Clean acoustic-backed ceiling textiles bonded with heat-resistant adhesive.
                </p>
              </div>
              <div className="card-light" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1.05rem' }}>Diamond & OEM Ribbed Patterns</h3>
                <p className="card-copy" style={{ fontSize: '0.88rem' }}>
                  Choose sporty double-diamond quilting or clean factory-inspired horizontal pleats.
                </p>
              </div>
              <div className="card-light" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1.05rem' }}>Contrast Yellow or Monochrome</h3>
                <p className="card-copy" style={{ fontSize: '0.88rem' }}>
                  High-tensile bonded thread in crisp white, stealth black, or signature yellow.
                </p>
              </div>
            </div>
          </div>

          <EditorialVisual variant="detail" />
        </div>
      </section>

      {/* 4-Step Workshop Process */}
      <section className="section-dark">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Workflow
              </span>
              <h2 className="section-title">How a Workshop Build Works</h2>
            </div>
            <a
              href={BRAND.tiktokUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light"
            >
              See Process Reels on {BRAND.handle}
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="grid-4">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="card-dark">
                <span className="card-index">{item.step}</span>
                <h3 style={{ fontSize: '1.15rem' }}>{item.title}</h3>
                <p className="card-copy">{item.detail}</p>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: '48px',
              paddingTop: '32px',
              borderTop: '1px solid #262626',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.4rem' }}>Request an Estimate for Your Vehicle</h3>
              <p style={{ color: '#A3A3A3', marginTop: '4px' }}>
                Call with your car model and year, or drop by Summit Figa for an in-person check.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a href={BRAND.phones[0].href} className="btn btn-yellow">
                <Phone size={16} />
                {BRAND.phones[0].display}
              </a>
              <a href={BRAND.phones[1].href} className="btn btn-outline-light">
                <Phone size={16} />
                {BRAND.phones[1].display}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
