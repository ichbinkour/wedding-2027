import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_TOKEN } from '../../config/api';
import './Timeline.css';

function Timeline({ labels, language }) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTodos = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await axios.get('http://localhost:1337/api/todos', {
          headers: { Authorization: `Bearer ${API_TOKEN}` },
          params: { locale: language },
        });
        const data = response.data?.data;
        setTodos(Array.isArray(data) ? data : []);
      } catch (fetchError) {
        console.error('Error fetching todos:', fetchError);
        setError(language === 'en' ? 'Unable to load the schedule.' : 'Impossible de charger le programme.');
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, [language]);

  const getTodoContent = (todo) => todo.attributes || todo;

  return (
    <main className="timeline-page container py-5">
      <header className="timeline-heading">
        <h1>{labels.timelineTitle}</h1>
      </header>

      {loading && <p className="timeline-status">{language === 'en' ? 'Loading...' : 'Chargement...'}</p>}
      {error && <p className="timeline-status timeline-error">{error}</p>}
      {!loading && !error && todos.length === 0 && (
        <p className="timeline-status">{language === 'en' ? 'No events available.' : 'Aucun événement disponible.'}</p>
      )}

      <ol className="timeline-list">
        {todos.map((todo, index) => {
          const content = getTodoContent(todo);
          const title = content.title || content.name || content.task || `Todo ${index + 1}`;
          const text = content.description || content.text || content.content;
          const time = content.time || content.date || '';

          return (
            <li className="timeline-event" key={todo.id || index}>
            <time>{time}</time>
            <div>
              <h2>{title}</h2>
              {text && <p>{typeof text === 'string' ? text : JSON.stringify(text)}</p>}
            </div>
          </li>
          );
        })}
      </ol>
    </main>
  );
}

export default Timeline;
