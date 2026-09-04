import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import './Details.css';

const Details = ({ labels }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const TOKEN = "d8f006afcb1065b7bbd80d76f34552ae54d557b16a1ebc808cef20e44fb6cec2fbadbf3d102432329475cb442f0b4068ec22af0a2f38b312c2f27a46c320d85d9823b6aedf8d8ac07546aee9fc696addce403d0530f5675cda1b814b6c8e3e8c4ee4e2c42c20fa049fc368d632de2eb24fea232b64e66e80258d6c75342ba0e4";

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError('');
      
      try {
        const response = await axios.get('http://localhost:1337/api/detail', {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        });
        setDetails(response.data.data);
      } catch (err) {
        console.error('Error fetching details:', err);
        setError('Failed to load details');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, []);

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

  const items = Array.isArray(details?.test) ? details.test : [];

  return (
    <div className="page-details container py-5">
      <h1 className="mb-4">{labels.details}</h1>
      {loading && <p>Loading...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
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
}

export default Details;
