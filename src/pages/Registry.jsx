import React from 'react';
import { useTranslation } from 'react-i18next';

function Registry() {
  const { t } = useTranslation();

  return (
    <div className="page-registry container py-5">
      <h1 className="page-title">{t('registry')}</h1>
      <p className="page-intro">
        {t('registryIntro')}
      </p>
      <p>{t('comingSoon')}</p>
    </div>
  );
}

export default Registry;
