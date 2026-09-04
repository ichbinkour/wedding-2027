import React from 'react';
import './Location.css';

function Location({ labels }) {
  const address = "3 Rue de l'École, 68210 Fulleren, France";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const embeddedMapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <main className="location-page container-fluid py-5">
      <header className="location-heading">
        <h1>{labels.locationTitle}</h1>
      </header>

      <section className="location-layout" aria-label={labels.locationTitle}>
        <div className="venue-panel">
          <p className="venue-label">{labels.ceremony}</p>
          <div className="venue-address">
            <div>
              <p>{labels.address}</p>
              <strong>{address}</strong>
            </div>
          </div>
          <a className="location-button" href={mapsUrl} target="_blank" rel="noreferrer">
            <span aria-hidden="true">↗</span>
            {labels.openMaps}
          </a>
        </div>

        <div className="map-container">
          <iframe
            title={labels.directions}
            src={embeddedMapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}

export default Location;
