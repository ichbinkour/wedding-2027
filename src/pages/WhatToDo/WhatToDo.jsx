import React from 'react';
import { useTranslation } from 'react-i18next';
import './WhatToDo.css';

const formatTravelTime = (value, t) => {
  const totalMinutes = Number(value);

  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) {
    return '--:--';
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = Math.floor(totalMinutes % 60);

  const formattedMinutes = String(minutes).padStart(2, '0');
  return value < 60
    ? t('activitiesPage.minutes', { minutes })
    : t('activitiesPage.hours', { hours, minutes: formattedMinutes });
};

function WhatToDo() {
  const { t } = useTranslation();
  const results = t('activities', { returnObjects: true });
  const activityLabels = t('activitiesPage', { returnObjects: true });

  return (
    <main className="what-to-do-page py-5">
      <header className="what-to-do-title">
        <h1>{t('whattodoTitle')}</h1>
        <p className="page-intro">{t('whattodoIntro')}</p>
      </header>

      <section
        className="what-to-do-list"
        aria-label={activityLabels.ariaLabel}
      >
        {results.length > 0 ? [...results].reverse().map((activity) => {
          const mapsUrl = activity.address
            ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activity.address)}`
            : null;

            return (
            <article className="what-to-do-item" key={activity.id || activity.title}>
              <h2 className="what-to-do-card-title">{activity.title}</h2>

              {activity.image && (
                <img
                  className="what-to-do-image"
                  src={activity.image}
                  alt={activity.title || ''}
                  loading="lazy"
                />
              )}

              <p className="what-to-do-description"><b>{activityLabels.description} </b>{activity.description}</p>
              <p className="what-to-do-description"><b>{activityLabels.address} </b>{activity.address}</p>
              <p className="what-to-do-description"><b>{activityLabels.time} </b>{formatTravelTime(activity.travelTime, t)}</p>
              {mapsUrl && (
                <a
                  className="what-to-do-maps-button"
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {activityLabels.maps}
                </a>
              )}
            </article>
          );
        }) : <p>{activityLabels.empty}</p>}
      </section>
    </main>
  );
}

export default WhatToDo;
