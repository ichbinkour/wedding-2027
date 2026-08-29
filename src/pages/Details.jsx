import React from 'react';

function Details({ labels }) {
  return (
    <div className="page-details container py-5">
      <h1 className="mb-4">{labels.details}</h1>
      <p>Contenu à venir...</p>
    </div>
  );
}

export default Details;
