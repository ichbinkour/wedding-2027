import React from 'react';
import './Faq.css';

const questions = {
  fr: [
    {
      question: 'Quand aura lieu le mariage ?',
      answer: 'Le mariage aura lieu le 4 septembre 2027.',
    },
    {
      question: 'Où se déroulera la cérémonie ?',
      answer: 'La cérémonie et la réception auront lieu à Fulleren. Retrouvez l’adresse et la carte sur la page « Où ».',
    },
    {
      question: 'Quelle tenue porter ?',
      answer: 'Une tenue élégante et confortable sera parfaite pour profiter pleinement de la journée.',
    },
    {
      question: 'Comment nous informer d’une allergie ou d’une préférence alimentaire ?',
      answer: 'Merci de nous le préciser lors de votre confirmation de présence afin que nous puissions prévenir le traiteur.',
    },
    {
      question: 'Que pouvons-nous vous offrir ?',
      answer: 'Le plus beau cadeau sera votre présence à nos côtés. Une urne sera également disponible sur place pour ceux qui le souhaitent.',
    },
    {
      question: 'Comment confirmer ma présence ?',
      answer: 'Les informations de confirmation seront communiquées prochainement. Merci de surveiller vos messages.',
    },
    {
      question: 'Puis-je proposer une chanson ?',
      answer: 'Oui ! Rendez-vous sur la page « Chansons » pour nous partager vos suggestions musicales.',
    },
  ],
  en: [
    {
      question: 'When will the wedding take place?',
      answer: 'The wedding will take place on September 4, 2027.',
    },
    {
      question: 'Where will the ceremony take place?',
      answer: 'The ceremony and reception will take place in Fulleren. Find the address and map on the Location page.',
    },
    {
      question: 'What should I wear?',
      answer: 'Elegant and comfortable attire will be perfect for enjoying the day.',
    },
    {
      question: 'How can I tell you about an allergy or dietary requirement?',
      answer: 'Please let us know when you RSVP so we can inform the caterer.',
    },
    {
      question: 'What can we give you as a gift?',
      answer: 'Having you with us is the greatest gift. There will also be a wishing box at the venue for those who wish to contribute.',
    },
    {
      question: 'How can I RSVP?',
      answer: 'Confirmation details will be shared soon. Please keep an eye on your messages.',
    },
    {
      question: 'Can I suggest a song?',
      answer: 'Yes! Visit the Songs page to share your musical suggestions with us.',
    },
  ],
};

function Faq({ labels, language }) {
  return (
    <main className="faq-page container py-5">
      <header className="faq-heading">
        <h1>{labels.faqTitle}</h1>
      </header>

      <section className="faq-list" aria-label={labels.faqTitle}>
        {questions[language].map(({ question, answer }) => (
          <details className="faq-item" key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
    </main>
  );
}

export default Faq;
