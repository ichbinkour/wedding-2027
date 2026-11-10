import React from 'react';
import ReactMarkdown from 'react-markdown';
import { useTranslation } from 'react-i18next';
import { detailItems } from '../../data/content';
import './Details.css';

const Details = () => {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage || 'fr';
  const items = detailItems[language] || detailItems.fr;

  const renderItemContent = (content) => {
    if (content === null || content === undefined) return null;

    if (typeof content === 'string' || typeof content === 'number') {
      return <ReactMarkdown>{String(content)}</ReactMarkdown>;
    }

    if (Array.isArray(content)) {
      return content.map((child, index) => (
        <React.Fragment key={index}>{renderItemContent(child)}</React.Fragment>
      ));
    }

    if (typeof content === 'object') {
      if (content.text) {
        return <ReactMarkdown>{content.text}</ReactMarkdown>;
      }
      if (content.type === 'list') {
        return (
          <ul>
            {content.children?.map((listItem, index) => (
              <li key={index}>{renderItemContent(listItem)}</li>
            ))}
          </ul>
        );
      }
      if (content.children) {
        return renderItemContent(content.children);
      }
    }

    return null;
  };

  return (
    <div className="page-details container py-5">
      <h1 className="page-title">{t('details.title')}</h1>
      <p className="page-intro">
        {t('details.intro')}
      </p>
      {items.length > 0 && (
        <div className="details-content-wrapper">
          <ul className="details-list">
            {items.map((item, index) => (
              item?.type === 'list'
                ? item.children?.map((listItem, listItemIndex) => (
                    <li key={`${index}-${listItemIndex}`}>
                      {renderItemContent(listItem)}
                    </li>
                  ))
                : <li key={index}>{renderItemContent(item)}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Details;
