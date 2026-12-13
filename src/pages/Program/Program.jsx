import React from 'react';
import ReactMarkdown from 'react-markdown';
import { useTranslation } from 'react-i18next';
import './Program.css';

function Program() {
  const { t } = useTranslation();
  // TODO: Update list of events with good ones.
  const todos = t('programPage.events', { returnObjects: true });

  const getTimeInMinutes = (timeValue) => {
    const timeMatch = String(timeValue || '').match(/(\d{1,2})\s*(?::|h)\s*(\d{2})?/i);

    if (!timeMatch) return null;

    const hours = Number(timeMatch[1]);
    const minutes = Number(timeMatch[2] || 0);

    return hours >= 0 && hours < 24 && minutes >= 0 && minutes < 60
      ? hours * 60 + minutes
      : null;
  };

  const getTodoContent = (todo) => todo.attributes || todo;

  const sortedTodos = [...todos].sort((eventA, eventB) => {
    const timeA = getTimeInMinutes(getTodoContent(eventA).time || getTodoContent(eventA).date);
    const timeB = getTimeInMinutes(getTodoContent(eventB).time || getTodoContent(eventB).date);
    if (timeA === null) return timeB === null ? 0 : 1;
    if (timeB === null) return -1;
    return timeA - timeB;
  });

  return (
    <main className="program-page container py-5">
      <header className="program-heading">
        <h1>{t('programTitle')}</h1>
        <p className="page-intro">{t('programPage.intro')}</p>
      </header>

      <ol className="program-list">
        {sortedTodos.map((todo, index) => {
          const content = getTodoContent(todo);
          const title = content.title || content.name || content.task || `Todo ${index + 1}`;
          const text = content.description || content.text || content.content;
          const time = content.time || content.date || '';

          return (
            <li className="program-event" key={todo.id || index}>
              {time && <time className="program-time">{time}</time>}
              <h2>
                <ReactMarkdown components={{ p: 'span' }}>
                  {String(title)}
                </ReactMarkdown>
              </h2>
              {text && <ReactMarkdown>{typeof text === 'string' ? text : JSON.stringify(text)}</ReactMarkdown>}
            </li>
          );
        })}
      </ol>
    </main>
  );
}

export default Program;
