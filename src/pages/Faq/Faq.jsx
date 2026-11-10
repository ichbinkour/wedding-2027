import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Faq.css';

function Faq() {
  const { t } = useTranslation();
  const questions = t('faqPage.questions', { returnObjects: true });
  const [openQuestions, setOpenQuestions] = useState(() => new Set());

  const toggleQuestion = (question) => {
    setOpenQuestions((currentOpenQuestions) => {
      const updatedOpenQuestions = new Set(currentOpenQuestions);
      if (updatedOpenQuestions.has(question)) {
        updatedOpenQuestions.delete(question);
      } else {
        updatedOpenQuestions.add(question);
      }
      return updatedOpenQuestions;
    });
  };

  return (
    <main className="faq-page container py-5">
      <header className="faq-heading">
        <h1>{t('faqTitle')}</h1>
        <p className="page-intro">
          {t('faqIntro')}
        </p>
      </header>

      <section className="faq-list" aria-label={t('faqTitle')}>
        {questions.map(({ question, answer }, index) => {
          const isOpen = openQuestions.has(question);
          const questionId = `faq-question-${index}`;
          const answerId = `faq-answer-${index}`;

          return (
            <article className={`faq-item${isOpen ? ' is-open' : ''}`} key={question}>
              <h2 className="faq-item-heading">
                <button
                  type="button"
                  className="faq-question"
                  id={questionId}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggleQuestion(question)}
                >
                  {question}
                </button>
              </h2>
              <div
                className="faq-answer"
                id={answerId}
                role="region"
                aria-labelledby={questionId}
                aria-hidden={!isOpen}
              >
                <div className="faq-answer-content">
                  <p>{answer}</p>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}

export default Faq;
