import React, { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { NilavilakkuSvg, LotusOrnamentSvg, GoldSparkleSvg } from './GoldOrnaments';

function LineageFlipCard({ person, malayalamRole, roleLabel, variant }) {
  const [flipped, setFlipped] = useState(false);

  const toggleFlip = () => setFlipped((f) => !f);

  return (
    <div
      className={`lineage-flip-scene ${variant}-scene`}
      onClick={toggleFlip}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFlip();
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${person.fullName} — ${flipped ? 'Tap to show parents' : 'Tap to read blessing note'}`}
    >
      <div className={`lineage-flip-inner ${flipped ? 'is-flipped' : ''}`}>

        {/* FRONT FACE: Portrait + Name + Parents */}
        <div className={`lineage-column lineage-face lineage-face-front ${variant}-column`}>
          <div className={`lineage-role-pill ${variant}-pill`}>
            <span className="font-malayalam" style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff' }}>
              {malayalamRole}
            </span>
            <span style={{ opacity: 0.6 }}>•</span>
            <span>{roleLabel}</span>
          </div>

          <h4 className="lineage-person-name font-royal">{person.fullName}</h4>

          <div className="lineage-details-card">
            <div className="lineage-item">
              <span className="lineage-label font-malayalam">മാതാപിതാക്കൾ • Parents</span>
              <p className="lineage-value">{person.parents}</p>
            </div>
          </div>

          <span className="lineage-flip-hint">
            <RotateCw size={12} /> Tap for blessing
          </span>
        </div>

        {/* BACK FACE: Heartfelt Blessing & Family Tribute */}
        <div className={`lineage-column lineage-face lineage-face-back ${variant}-column`}>
          <div className={`lineage-role-pill ${variant}-pill`}>
            <span className="font-malayalam" style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff' }}>
              {malayalamRole}
            </span>
            <span style={{ opacity: 0.6 }}>•</span>
            <span>BLESSING</span>
          </div>

          <div className="lineage-back-crest">
            <LotusOrnamentSvg size={28} />
          </div>

          <h4 className="lineage-person-name font-royal">{person.fullName}</h4>
          <p className="lineage-bio">"{person.bio}"</p>

          <span className="lineage-flip-hint">
            <RotateCw size={12} /> Tap for details
          </span>
        </div>

      </div>
    </div>
  );
}

export default function CoupleStory() {
  return (
    <>
      {/* ── COUPLE SECTION ── */}
      <section id="couple" className="couple-section">
        <div className="container">

          <div className="section-header reveal">
            <span className="section-tag">✦ Auspicious Union • മംഗള സംഗമം ✦</span>
            <h2 className="section-title text-gold">The Bride &amp; The Groom</h2>
            <div className="section-divider">
              <span className="line" />
              <span className="symbol"><LotusOrnamentSvg size={22} /></span>
              <span className="line" />
            </div>
          </div>

          {/* Royal Couple Master Card */}
          <div className="couple-master-card glass-card card-3d-scroll reveal">

            {/* Arch Photo */}
            <div className="couple-joint-photo-wrapper">
              <span className="arch-sparkle tl" aria-hidden="true"><GoldSparkleSvg size={18} /></span>
              <span className="arch-sparkle tr" aria-hidden="true"><GoldSparkleSvg size={18} /></span>

              <div className="couple-joint-arch-frame">
                <img
                  src={weddingConfig.couplePhotoSecond}
                  alt={`${weddingConfig.groom.fullName} & ${weddingConfig.bride.fullName}`}
                  className="couple-joint-photo"
                  loading="lazy"
                />
              </div>

              <div className="joint-lamp-badge">
                <span className="joint-lamp-icon"><NilavilakkuSvg size={26} /></span>
              </div>
            </div>

            {/* Names */}
            <div className="couple-joint-names-box">
              <h3 className="joint-name font-royal text-gold">{weddingConfig.groom.fullName}</h3>
              <span className="joint-weds font-script">weds <span className="weds-heart">♥</span></span>
              <h3 className="joint-name font-royal text-gold">{weddingConfig.bride.fullName}</h3>
            </div>

            <p className="joint-blessing-quote font-editorial">
              "{weddingConfig.loveQuote}"
            </p>

            <div className="joint-card-divider">
              <span className="divider-line" />
              <span className="divider-symbol"><LotusOrnamentSvg size={18} /></span>
              <span className="divider-line" />
            </div>

            {/* Lineage Flip Grid */}
            <div className="couple-lineage-grid">
              <LineageFlipCard
                person={weddingConfig.groom}
                malayalamRole="വരൻ"
                roleLabel="THE GROOM"
                variant="groom"
              />

              {/* Center divider */}
              <div className="lineage-center-divider">
                <span className="v-line" />
                <div className="v-symbol"><NilavilakkuSvg size={24} /></div>
                <span className="v-line" />
              </div>

              <LineageFlipCard
                person={weddingConfig.bride}
                malayalamRole="വധു"
                roleLabel="THE BRIDE"
                variant="bride"
              />
            </div>
          </div>

        </div>
      </section>

      {/* ── OUR STORY ── */}
      <section id="story" className="story-section">
        <div className="container">

          <div className="section-header reveal">
            <span className="section-tag">✦ Auspicious Milestones ✦</span>
            <h2 className="section-title text-gold">The Sacred Journey</h2>
            <div className="section-divider">
              <span className="line" />
              <span className="symbol"><LotusOrnamentSvg size={22} /></span>
              <span className="line" />
            </div>
          </div>

          {/* Sacred Sloka Card */}
          <div className="sloka-section">
            <div className="sloka-card card-3d-scroll reveal">
              <span className="sloka-lead">Sacred Mangalya Sloka</span>
              <p className="sloka-sanskrit">{weddingConfig.sacredSloka.sanskrit}</p>
              <p className="sloka-malayalam-text font-malayalam">{weddingConfig.sacredSloka.malayalam}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', maxWidth: 300, margin: '0.8rem auto' }}>
                <span style={{ flex: 1, height: 1, background: 'linear-gradient(90deg,transparent,var(--g500),transparent)' }} />
                <span style={{ color: 'var(--g300)', display: 'inline-flex' }}><LotusOrnamentSvg size={18} /></span>
                <span style={{ flex: 1, height: 1, background: 'linear-gradient(90deg,transparent,var(--g500),transparent)' }} />
              </div>
              <p className="sloka-meaning">{weddingConfig.sacredSloka.meaning}</p>
            </div>
          </div>

          {/* Timeline */}
          <div className="timeline-container">
            <div className="timeline-line" />
            {weddingConfig.ourStory.map((item, index) => (
              <div
                key={item.year}
                className={`timeline-item ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'} delay-${(index % 4) + 1}`}
              >
                <div className="timeline-node" />
                <div className="timeline-content glass-card card-3d-scroll">
                  <span className="timeline-year">{item.year} • {item.tag}</span>
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
