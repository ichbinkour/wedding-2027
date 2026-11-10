import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Location.css';

function Location() {
  const { t } = useTranslation();
  const [isMapLoading, setIsMapLoading] = useState(true);
  const [hasMapError, setHasMapError] = useState(false);
  const mapFrameRef = useRef(null);
  const address = "3 Rue de l'École, 68210 Fulleren, France";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const embeddedMapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  useEffect(() => {
    const mapFrame = mapFrameRef.current;
    const handleMapError = () => {
      setHasMapError(true);
      setIsMapLoading(false);
    };

    mapFrame?.addEventListener('error', handleMapError);
    return () => mapFrame?.removeEventListener('error', handleMapError);
  }, []);

  return (
    <main className="location-page container-fluid py-5">
      <header className="location-heading">
        <h1>{t('locationTitle')}</h1>
        <p className="page-intro">
          {t('locationIntro')}
        </p>
      </header>

      <section className="location-layout" aria-label={t('locationTitle')}>
        <div className="venue-panel">
          <p className="venue-label">{t('ceremony')}</p>
          <div className="venue-address">
            <div>
              <p>{t('address')}</p>
              <strong>{address}</strong>
            </div>
          </div>
          <a className="location-button" href={mapsUrl} target="_blank" rel="noreferrer">
            <span aria-hidden="true">↗</span>
            {t('openMaps')}
          </a>
        </div>

        <div className="map-container" aria-busy={isMapLoading}>
          <iframe
            ref={mapFrameRef}
            title={t('directions')}
            src={embeddedMapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setIsMapLoading(false)}
          />
          {isMapLoading && (
            <div className="map-loading" role="status" aria-live="polite">
              <span className="map-loading-spinner" aria-hidden="true" />
              <span>{t('mapLoading')}</span>
            </div>
          )}
          {hasMapError && (
            <div className="map-error" role="status">
              <p>{t('mapError')}</p>
              <a href={mapsUrl} target="_blank" rel="noreferrer">
                {t('openMaps')}
              </a>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Location;
