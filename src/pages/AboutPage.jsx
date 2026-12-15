import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ArrowUpRight, ArrowRight } from 'lucide-react';
import { BRAND, ABOUT_VALUES } from '../data/siteData';
import EditorialVisual from '../components/EditorialVisual';

export default function AboutPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow" style={{ color: '#FFD400' }}>
            <span className="eyebrow-dot" />
            About Us · {BRAND.handle}
          </span>
          <h1>Crafted in Addis Ababa. Shared with Drivers Everywhere.</h1>
          <p>
            Elu Tapisery ({BRAND.amharicName}) is an automotive interior upholstery workshop in
            Summit Figa dedicated to restoring and customizing car cabins with honest craftsmanship.
          </p>
        </div>
      </section>

      {/* Story + Workshop Image */}
      <section className="section-light">
        <div className="container media-split">
          <EditorialVisual variant="workshop" />

          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Our Story
            </span>
            <h2 className="section-title" style={{ marginBottom: '18px' }}>
              From the Sewing Table to Your Daily Drive
            </h2>
            <p className="card-copy" style={{ marginBottom: '16px', fontSize: '1rem' }}>
              Every vehicle interior tells a story. At <strong>{BRAND.name}</strong> (
              {BRAND.amharicName}), we started with a straightforward goal: give Addis Ababa car
              owners interior upholstery work that rivals factory showroom fitment—without having
              to settle for loose, off-the-shelf covers.
            </p>
            <p className="card-copy" style={{ marginBottom: '26px', fontSize: '1rem' }}>
              Through our TikTok page{' '}
              <a
                href={BRAND.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                style={{ fontWeight: 700, textDecoration: 'underline' }}
              >
                {BRAND.handle}
              </a>
              , drivers across Ethiopia watch our real before-and-after builds—seeing the exact
              cutting, foam shaping, and double-stitch finishing that go into every seat, door
              panel, and headliner before delivery.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a
                href={BRAND.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-black"
              >
                Follow {BRAND.handle}
                <ArrowUpRight size={16} />
              </a>
              <Link to="/services" className="btn btn-outline-dark">
                Explore Services
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Workshop Values */}
      <section className="section-offwhite">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Our Principles
              </span>
              <h2 className="section-title">What Guides Every Build</h2>
            </div>
          </div>

          <div className="grid-3">
            {ABOUT_VALUES.map((value) => (
              <article key={value.index} className="card-light">
                <span className="card-index">{value.index}</span>
                <h3 className="card-title">{value.title}</h3>
                <p className="card-copy">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visit & Contact Workshop */}
      <section className="section-dark">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Visit the Workshop
              </span>
              <h2 className="section-title">Find Elu Tapisery in Summit Figa</h2>
            </div>
            <p className="section-lead">
              Stop by to compare material swatches in person or call ahead to schedule your
              vehicle’s interior appointment.
            </p>
          </div>

          <div className="grid-3">
            <div className="card-dark">
              <MapPin size={22} color="#FFD400" />
              <h3 style={{ fontSize: '1.2rem' }}>Location</h3>
              <p className="card-copy">{BRAND.location}</p>
              <span style={{ fontSize: '0.84rem', color: '#FFD400', fontWeight: 600 }}>
                Summit / Figa Corridor
              </span>
            </div>

            <div className="card-dark">
              <Phone size={22} color="#FFD400" />
              <h3 style={{ fontSize: '1.2rem' }}>Direct Phone</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {BRAND.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    style={{ fontSize: '1.08rem', fontWeight: 700, color: '#FFFFFF' }}
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>

            <div className="card-dark">
              <Clock size={22} color="#FFD400" />
              <h3 style={{ fontSize: '1.2rem' }}>Workshop Hours & Social</h3>
              <p className="card-copy">{BRAND.hours}</p>
              <a
                href={BRAND.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: '#FFD400',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                TikTok {BRAND.handle} <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
