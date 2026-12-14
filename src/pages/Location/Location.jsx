import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Location.css';

function Location() {
  const { t, i18n } = useTranslation();
  const language = (i18n.resolvedLanguage || i18n.language || 'fr').split('-')[0];
  const isEnglish = language === 'en';
  const hometown = isEnglish
    ? t('locationHometown', { returnObjects: true })
    : null;
  const [isMapLoading, setIsMapLoading] = useState(true);
  const [hasMapError, setHasMapError] = useState(false);
  const mapFrameRef = useRef(null);
  const address = "3 Rue de l'École, 68210 Fulleren, France";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const embeddedMapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  useEffect(() => {
    // if (isEnglish) return undefined;

    const mapFrame = mapFrameRef.current;
    const handleMapError = () => {
      setHasMapError(true);
      setIsMapLoading(false);
    };

    mapFrame?.addEventListener('error', handleMapError);
    return () => mapFrame?.removeEventListener('error', handleMapError);
  }, [isEnglish]);

  return (
    <main className="location-page container-fluid py-5">
      <header className="location-heading">
        <h1>{t('locationTitle')}</h1>
      </header>

      {isEnglish ? (
        <section className="location-hometown" aria-labelledby="location-hometown-title">
          <h2 className="location-hometown-title" id="location-hometown-title">
            {hometown.title}
          </h2>
          <div className="hometown-cards">
            {hometown.sections.map((section) => (
              <article className="hometown-card" key={section.title}>
                <div className="hometown-copy">
                  <h3>{section.title}</h3>
                  <p className="hometown-subtitle">{section.subtitle}</p>
                  <p className="hometown-description">{section.description}</p>
                  <aside className="hometown-anecdote">
                    <p>{section.anecdote}</p>
                  </aside>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <section className="location-layout location-layout--french" aria-label={t('locationTitle')}>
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
      )}
    </main>
  );
}

export default Location;
