import React, { useState } from 'react';
import { MapPin, Navigation, Car, Compass, Hand, Lock } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

export default function VenueMap() {
  const [isMapActive, setIsMapActive] = useState(false);
  const encodedQuery = encodeURIComponent(weddingConfig.venue.mapQuery);
  const embedUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="venue-panel" id="venue">
      <div className="venue-panel-heading">
        <MapPin size={19} />
        <div>
          <h3 className="venue-name">{weddingConfig.venue.name}</h3>
          <p className="venue-hall">{weddingConfig.venue.hall}</p>
        </div>
      </div>

      <ul className="venue-meta-list">
        <li className="venue-meta-item">
          <MapPin size={18} />
          <div><strong>Address</strong><div>{weddingConfig.venue.address}</div></div>
        </li>
        <li className="venue-meta-item">
          <Compass size={18} />
          <div><strong>Landmark</strong><div>{weddingConfig.venue.landmark}</div></div>
        </li>
        <li className="venue-meta-item">
          <Car size={18} />
          <div><strong>Parking</strong><div>{weddingConfig.venue.notes}</div></div>
        </li>
      </ul>

      <div className={`map-container ${isMapActive ? 'map-unlocked' : 'map-locked'}`}>
        <iframe
          title="Raj Palace Auditorium Poinachi Location"
          src={embedUrl}
          className="map-iframe"
          loading="lazy"
          allowFullScreen
        />

        {!isMapActive ? (
          <button
            type="button"
            className="map-scroll-guard"
            onClick={() => setIsMapActive(true)}
            aria-label="Unlock interactive map to pan and zoom"
          >
            <span className="map-guard-pill">
              <Hand size={14} /> Tap map to pan &amp; zoom
            </span>
          </button>
        ) : (
          <button
            type="button"
            className="map-lock-btn"
            onClick={() => setIsMapActive(false)}
            aria-label="Lock map for page scrolling"
          >
            <Lock size={12} /> Done
          </button>
        )}
      </div>

      <a
        href={weddingConfig.venue.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-gold-primary venue-directions"
      >
        <Navigation size={18} /> Get directions
      </a>
    </div>
  );
}
