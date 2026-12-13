import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './WhereToSleep.css';

const accommodations = [
  {
    "id": "airbnb",
    "title": "Tous les Airbnb autour de Fulleren",
    "type": "Airbnb",
    "address": "68210 Fulleren et environs",
    "link": "https://www.airbnb.fr/fulleren-france/stays",
    "directionLink": "https://www.google.com/maps/dir/?api=1&origin=3+Rue+de+l+Ecole+68210+Fulleren&destination=Fulleren"
  },
  {
    "id": "sundgovienne",
    "title": "Hôtel-Restaurant Auberge Sundgovienne - Logis Hotels",
    "type": "Hôtel / Auberge",
    "address": "1 Rte de Belfort, 68130 Carspach",
    "link": "https://www.auberge-sundgovienne.fr/",
    "directionLink": "https://www.google.com/maps/dir/?api=1&origin=3+Rue+de+l+Ecole+68210+Fulleren&destination=1+Rte+de+Belfort+68130+Carspach"
  },
  {
    "id": "collin",
    "title": "Hôtel restaurant Collin",
    "type": "Hôtel",
    "address": "4 Rue du Château, 68480 Ferrette",
    "link": "https://www.hotel-restaurant-collin.fr/fr/",
    "directionLink": "https://www.google.com/maps/dir/?api=1&origin=3+Rue+de+l+Ecole+68210+Fulleren&destination=4+Rue+du+Chateau+68480+Ferrette"
  },
  {
    "id": "paysanne",
    "title": "Auberge Paysanne",
    "type": "Auberge",
    "address": "1 Rue de Wolschwiller, 68480 Lutter",
    "link": "https://www.auberge-hostellerie-paysanne.com/",
    "directionLink": "https://www.google.com/maps/dir/?api=1&origin=3+Rue+de+l+Ecole+68210+Fulleren&destination=1+Rue+de+Wolschwiller+68480+Lutter"
  },
  {
    "id": "petitKohlberg",
    "title": "Le Petit Kohlberg Hôtel & Restaurant",
    "type": "Hôtel",
    "address": "Petit Kohlberg, 68480 Lucelle",
    "link": "http://www.petitkohlberg.com/",
    "directionLink": "https://www.google.com/maps/dir/?api=1&origin=3+Rue+de+l+Ecole+68210+Fulleren&destination=Petit+Kohlberg+68480+Lucelle"
  },
  {
    "id": "saintBrice",
    "title": "Auberge Saint Brice",
    "type": "Auberge",
    "address": "Lieu dit Saint-Brice, 68480 Oltingue",
    "link": "https://www.facebook.com/aubergestbrice/",
    "directionLink": "https://www.google.com/maps/dir/?api=1&origin=3+Rue+de+l+Ecole+68210+Fulleren&destination=Lieu+dit+Saint-Brice+68480+Oltingue"
  },
  {
    "id": "kuentzBix",
    "title": "Hôtel Restaurant Kuentz-Bix",
    "type": "Hôtel",
    "address": "13 Rue d'Altkirch, 68130 Wittersdorf",
    "link": "https://www.facebook.com/kuentz.hotel/",
    "directionLink": "https://www.google.com/maps/dir/?api=1&origin=3+Rue+de+l+Ecole+68210+Fulleren&destination=13+Rue+d+Altkirch+68130+Wittersdorf"
  }
]

export default function WhereToSleep() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage || 'fr';
  const sleepLabels = t('sleep', { returnObjects: true });
  const [emailCopyStatus, setEmailCopyStatus] = useState('');

  const copyContactEmail = async () => {
    setEmailCopyStatus('');

    try {
      await navigator.clipboard.writeText(sleepLabels.contactEmail);
      setEmailCopyStatus('copied');
    } catch {
      setEmailCopyStatus('error');
    }
  };

  return (
    <main className="where-to-sleep-page container py-5">
      <header className="where-to-sleep-header">
        <h1 className="where-to-sleep-title">{sleepLabels.title}</h1>
      </header>

      <section aria-labelledby="stay-options" className="where-to-sleep-content">
        <div className="where-to-sleep-grid">
          <article className="where-to-sleep-card where-to-sleep-card--info">
            <h3 className="where-to-sleep-card-title">{sleepLabels.adventureTitle}</h3>
            <p className="where-to-sleep-text">
              {sleepLabels.adventureBeforeEmail}{' '}
              <button
                type="button"
                className="where-to-sleep-email"
                aria-label={sleepLabels.copyEmail}
                onClick={copyContactEmail}
              >
                <span className="where-to-sleep-email-text">{sleepLabels.contactEmail}</span>
                <span className="where-to-sleep-email-icon" aria-hidden="true">
                  {emailCopyStatus === 'copied' ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="8" y="8" width="13" height="13" rx="2" />
                      <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
                    </svg>
                  )}
                </span>
              </button>
              {sleepLabels.adventureAfterEmail}
              {emailCopyStatus === 'error' && (
                <span className="where-to-sleep-copy-error" role="status">
                  {sleepLabels.emailCopyError}
                </span>
              )}
            </p>
          </article>
          <article className="where-to-sleep-card where-to-sleep-card--info">
            <h3 className="where-to-sleep-card-title">{sleepLabels.localsTitle}</h3>
            <p className="where-to-sleep-text">
              {sleepLabels.localsDescription}
              <br />
              {sleepLabels.localsGearDescription}
            </p>
          </article>
        </div>

        <h2 id="stay-options" className="where-to-sleep-heading">
          {sleepLabels.nearbyTitle}
        </h2>

        <div className="where-to-sleep-grid">
          {accommodations.map((accommodation) => {
            const isAirbnb = accommodation.id === 'airbnb';
            const description = sleepLabels.accommodations[accommodation.id].description;
            const title = isAirbnb ? sleepLabels.airbnbTitle : accommodation.title;
            const actionUrl = isAirbnb
              ? `https://www.airbnb.${language === 'en' ? 'com' : 'fr'}/s/homes?query=${encodeURIComponent(accommodation.address)}`
              : accommodation.directionLink;

            return (
              <article key={accommodation.id} className="where-to-sleep-card">
                <h3 className="where-to-sleep-card-title">
                  {isAirbnb ? (
                    title
                  ) : (
                    <a href={accommodation.link} target="_blank" rel="noreferrer">
                      {title}
                    </a>
                  )}
                </h3>
                <p className="where-to-sleep-text">{description}</p>
                <p className="where-to-sleep-address">{accommodation.address}</p>
                <a
                  className="where-to-sleep-link"
                  href={actionUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span
                    className={`where-to-sleep-link-icon ${isAirbnb ? 'where-to-sleep-link-icon--airbnb' : 'where-to-sleep-link-icon--maps'}`}
                    aria-hidden="true"
                  />
                  <span className={isAirbnb ? undefined : 'where-to-sleep-maps-label'}>
                    {isAirbnb ? sleepLabels.airbnbLink : sleepLabels.mapsLink}
                  </span>
                </a>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
