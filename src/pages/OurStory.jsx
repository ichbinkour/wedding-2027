import React from 'react';

import axios from 'axios';

async function OurStory({ labels }) {
  // const sectionsData = await axios.get('http://localhost:1337/api/sections', {
  //   headers: {
  //     Authorization: 'Bearer c03b7b8e1ef917ad90a7662faede355abd93e3457dba67f09d7b5bf4e7fb1b33e2954122b27b5b2ef367cf3396a69684132631e6878630f7ed65dae26263e88cc87b802c8d0cdf779a5f1b1c7354a51b53c3f9613e88b8daa021fec665aafa17b90470d16cbcfbbda21f8219167b22ecd3580b572452cde632efb8129ba9f225',
  //   }
  // }).then(response => {
  //   console.log('Sections data:', response.data);
  //   return response.data;
  // }).catch(error => {
  //   console.error('Error fetching sections:', error);
  //   return null;
  // });

  return (
    <div className="page-our-story container py-5">
      {/* <h1 className="mb-4">{labels.ourStory}</h1>
      <p>Contenu à venir...</p> */}
    </div>
  );
}

export default OurStory;
