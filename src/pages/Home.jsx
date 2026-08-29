import React from 'react';
import Hero from '../components/Hero/Hero';

function Home({ heroTitle }) {
  return (
    <div className="page-home">
      <Hero title={heroTitle} />
    </div>
  );
}

export default Home;
