import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const activitiesImages = {
  ballon: require('./assets/images/auberge_du_ballon_alsace.jpg'),
  gerardmer: require('./assets/images/lac_gerarmer.jpg'),
  ribeauville: require('./assets/images/ribeauville.jpg'),
};

const resources = {
  fr: {
    translation: {
      home: 'Accueil',
      location: 'Lieu',
      locationTitle: 'Le lieu',
      locationIntro: 'Nous avons hâte de vous retrouver pour célébrer ce jour avec nous. La cérémonie aura lieu à Fulleren, en France.',
      ceremony: 'Cérémonie et réception',
      address: 'Adresse',
      directions: 'Itinéraire',
      openMaps: 'Ouvrir dans Google Maps',
      mapLoading: 'Chargement de la carte…',
      mapError: 'La carte n’a pas pu être chargée.',
      locationNote: 'Les informations pratiques seront bientôt disponibles.',
      whattodo: 'Que faire',
      whattodoTitle: 'Que faire ?',
      whattodoIntro: 'Prolongez votre séjour et découvrez quelques idées pour profiter pleinement de la région.',
      program: 'Programme',
      programTitle: 'Le déroulement de la journée',
      programIntro: 'Découvrez le programme de notre journée, de l’accueil à la mairie jusqu’aux festivités du soir.',
      faq: 'FAQ',
      faqTitle: 'Questions fréquentes',
      faqIntro: 'Trouvez les réponses aux questions fréquemment posées concernant le mariage.',
      languageToggle: 'EN',
      heroTitle: 'Bethany & Valentin',
      songs: 'Chansons',
      suggestSong: 'Suggérez une chanson',
      suggestSongTitle: 'Suggérez une chanson / Suggest a Song',
      songIntro: 'Aidez-nous à créer une playlist qui nous ressemble ! Suggérez les chansons que vous aimeriez entendre lors de notre mariage.',
      songTitle: 'Titre de la chanson',
      artist: 'Artiste',
      yourName: 'Votre nom (optionnel)',
      submit: 'Soumettre',
      thankYouSuggestion: 'Merci pour votre suggestion!',
      ourPlaylist: 'Vos suggestions',
      date: 'Date',
      receivedSuggestions: 'Suggestions reçues',
      from: 'De',
      suggestedOn: 'Suggéré le',
      whereToSleep: 'Dormir',
      registry: 'Liste de mariage',
      details: {
        title: 'Détails',
        intro: 'Retrouvez ici toutes les informations utiles pour préparer votre venue.',
      },
      registryIntro: 'Les informations concernant notre liste de mariage seront bientôt disponibles.',
      comingSoon: 'Contenu à venir...',
      language: {
        navigationMenu: 'Ouvrir ou fermer le menu de navigation',
      },
      songsPage: {
        saveError: 'Les données n’ont pas pu être enregistrées sur cet appareil.',
        duplicateError: 'Cette chanson a déjà été suggérée.',
        deleteAllConfirmation: 'Supprimer toutes les chansons de la playlist ? Cette action est irréversible.',
        deleteAll: 'Tout supprimer',
        suggestedBy: 'Suggérée par {{name}}',
        like: 'J’aime {{song}}',
        dislike: 'Je n’aime pas {{song}}',
      },
      activitiesPage: {
        description: 'Description :',
        address: 'Adresse :',
        time: 'Temps de trajet :',
        maps: 'Ouvrir dans Google Maps',
        ariaLabel: 'Activités à découvrir',
        empty: 'Aucune activité disponible.',
        minutes: '{{minutes}} min',
        hours: '{{hours}}h{{minutes}}',
      },
      activities: [
        {
          title: "Auberge du Ballon d'Alsace",
          description: "Niché au cœur des Vosges, l'Auberge du Ballon d'Alsace offre des vues à couper le souffle, une cuisine régionale authentique et le charme rustique de la montagne.",
          travelTime: 50,
          address: "Auberge du Ballon d'Alsace Route du Ballon d'Alsace, 90200 Lepuix",
          image: activitiesImages.ballon,
        },
        {
          title: 'Lac de Gérardmer',
          description: "Le grand lac naturel des Vosges ! Parfait pour faire une promenade en bateau électrique, faire le tour à pied (environ 6 km) ou boire un verre au bord de l'eau.",
          travelTime: 70,
          address: 'Lac de Gérardmer, 88400 Gérardmer',
          image: activitiesImages.gerardmer,
        },
        {
          title: 'Ribeauvillé — Cité médiévale & charme Alsacien',
          description: "Notre cité médiévale préférée sur la Route des Vins ! Entre ses ruelles pavées, ses maisons colorées à colombages et ses enseignes en fer forgé, c'est une véritable carte postale alsacienne où il fait bon se promener.",
          travelTime: 60,
          address: 'Ribeauvillé, 68150 Ribeauvillé',
          image: activitiesImages.ribeauville,
        },
      ],
      programPage: {
        intro: 'Découvrez le programme de notre journée, de l’accueil à la mairie jusqu’aux festivités du soir.',
        events: [
          {
            id: 1,
            title: 'Arrivée au domaine & Rafraîchissements',
            description: 'Accueil des invités sur le lieu de réception, rafraîchissements et découverte du jardin.',
            time: '15h30',
          },
          {
            id: 2,
            title: 'Cocktail & Photos de groupe',
            description: "Vin d'honneur, animations culinaires et séances photos souvenir avec l'ensemble des proches.",
            time: '17h00',
          },
          {
            id: 3,
            title: 'Cérémonie civile à la Mairie',
            description: "Rendez-vous sur le parvis de la mairie pour célébrer notre union officielle devant M. le Maire.",
            time: '14h00',
          },
          {
            id: 4,
            title: 'Dîner & Festivités',
            description: 'Passage à table pour le repas festif, ponctué de discours et de surprises.',
            time: '20h00',
          },
        ],
      },
      faqPage: {
        questions: [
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
      },
      sleep: {
        title: 'Où dormir',
        intro: 'Retrouvez une sélection d’hébergements pour profiter pleinement de votre séjour dans la région.',
        sectionTitle: 'Hébergements',
        adviceLabel: 'Conseil :',
        advice: 'Nous vous recommandons de réserver rapidement, surtout si vous voyagez pendant une période très demandée.',
        mapsLink: 'Itinéraire Google Maps',
        airbnbLink: 'Voir les logements sur Airbnb',
        iconCredit: 'Icônes fournies par',
        airbnbTitle: 'Tous les Airbnb autour de Fulleren',
        accommodations: {
          sundgovienne: {
            description: 'Auberge proposant des chambres et suites sobres avec minibar, un restaurant lumineux et un jardin avec étang (à environ 11 km de Fulleren).',
          },
          collin: {
            description: 'Hôtel décontracté avec des chambres modernes et un restaurant de cuisine régionale, au pied du château de Ferrette (à environ 15 km de Fulleren).',
          },
          paysanne: {
            description: 'Chambres rustiques au-dessus d’un restaurant ou dans une authentique ferme alsacienne du XVIIe siècle à Lutter (à environ 13 km de Fulleren).',
          },
          petitKohlberg: {
            description: 'Chambres fonctionnelles et restaurant panoramique avec vue sur le Sundgau à Lucelle (à environ 18 km de Fulleren).',
          },
          saintBrice: {
            description: 'Auberge champêtre et chaleureuse, réputée pour sa cuisine locale au cœur de la nature à Oltingue (à environ 16 km de Fulleren).',
          },
          kuentzBix: {
            description: 'Chambres sobres, restaurant traditionnel et piscine extérieure à Wittersdorf (à environ 14 km de Fulleren).',
          },
          airbnb: {
            description: 'Lien vers une recherche de logements privés, gîtes et appartements disponibles dans les environs immédiats.',
          },
        },
      },
    },
  },
  en: {
    translation: {
      home: 'Home',
      location: 'Location',
      locationTitle: 'The venue',
      locationIntro: 'We can’t wait to celebrate this special day with you. The ceremony will take place in Fulleren, France.',
      ceremony: 'Ceremony and reception',
      address: 'Address',
      directions: 'Directions',
      openMaps: 'Open in Google Maps',
      mapLoading: 'Loading map…',
      mapError: 'The map could not be loaded.',
      locationNote: 'Practical information will be available soon.',
      whattodo: 'What to do',
      whattodoTitle: 'What to do?',
      whattodoIntro: 'Extend your stay and discover a few ideas to make the most of the region.',
      program: 'Program',
      programTitle: 'The wedding day',
      programIntro: 'Discover the schedule for our day, from the ceremony at the town hall to the evening celebrations.',
      faq: 'FAQ',
      faqTitle: 'Frequently asked questions',
      faqIntro: 'Find answers to frequently asked questions about the wedding.',
      languageToggle: 'FR',
      heroTitle: 'Bethany & Valentin',
      songs: 'Songs',
      suggestSong: 'Suggest a Song',
      suggestSongTitle: 'Suggest a Song / Suggérez une chanson',
      songIntro: 'Help us create a playlist that feels like us! Suggest songs you would love to hear at our wedding.',
      songTitle: 'Song Title',
      artist: 'Artist',
      yourName: 'Your Name (optional)',
      submit: 'Submit',
      thankYouSuggestion: 'Thank you for your suggestion!',
      ourPlaylist: 'Your suggestions',
      date: 'Date',
      receivedSuggestions: 'Received Suggestions',
      from: 'From',
      suggestedOn: 'Suggested on',
      whereToSleep: 'Sleep',
      registry: 'Wedding registry',
      details: {
        title: 'Details',
        intro: 'Find all the practical information you need to prepare for your visit.',
      },
      registryIntro: 'Information about our wedding registry will be available soon.',
      comingSoon: 'Content coming soon...',
      language: {
        navigationMenu: 'Open or close the navigation menu',
      },
      songsPage: {
        saveError: 'The data could not be saved on this device.',
        duplicateError: 'This song has already been suggested.',
        deleteAllConfirmation: 'Delete all songs from the playlist? This action cannot be undone.',
        deleteAll: 'Delete all',
        suggestedBy: 'Suggested by {{name}}',
        like: 'Like {{song}}',
        dislike: 'Dislike {{song}}',
      },
      activitiesPage: {
        description: 'Description:',
        address: 'Address:',
        time: 'Travel time:',
        maps: 'Open in Google Maps',
        ariaLabel: 'Activities to discover',
        empty: 'No activities available.',
        minutes: '{{minutes}} min',
        hours: '{{hours}}h{{minutes}}',
      },
      activities: [
        {
          title: "Auberge du Ballon d'Alsace",
          description: "Nestled in the heart of the Vosges, Auberge du Ballon d'Alsace offers breathtaking views, authentic regional cuisine, and rustic mountain charm.",
          travelTime: 50,
          address: "Auberge du Ballon d'Alsace, Route du Ballon d'Alsace, 90200 Lepuix",
          image: activitiesImages.ballon,
        },
        {
          title: 'Lake Gérardmer',
          description: 'The largest natural lake in the Vosges! Perfect for an electric boat ride, a walk around the lake (about 6 km), or a drink by the water.',
          travelTime: 70,
          address: 'Lake Gérardmer, 88400 Gérardmer',
          image: activitiesImages.gerardmer,
        },
        {
          title: 'Ribeauvillé — Medieval Town & Alsatian Charm',
          description: "Our favorite medieval town on the Alsace Wine Route! With its cobbled streets, colorful half-timbered houses, and wrought-iron signs, it's a picture-perfect Alsatian town that's lovely to explore.",
          travelTime: 60,
          address: 'Ribeauvillé, 68150 Ribeauvillé',
          image: activitiesImages.ribeauville,
        },
      ],
      programPage: {
        intro: 'Discover the schedule for our day, from the ceremony at the town hall to the evening celebrations.',
        events: [
          {
            id: 1,
            title: 'Arrival at the venue & Refreshments',
            description: 'Welcome drinks at the reception venue and time to explore the garden.',
            time: '3:30 PM',
          },
          {
            id: 2,
            title: 'Cocktail & Group Photos',
            description: 'Drinks, food stations and group photos with family and friends.',
            time: '5:00 PM',
          },
          {
            id: 3,
            title: 'Civil Ceremony at the Town Hall',
            description: 'Meet on the steps of the town hall to celebrate our official union with the mayor.',
            time: '2:00 PM',
          },
          {
            id: 4,
            title: 'Dinner & Celebrations',
            description: 'Sit down for a festive dinner, with speeches and surprises throughout the evening.',
            time: '8:00 PM',
          },
        ],
      },
      faqPage: {
        questions: [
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
      },
      sleep: {
        title: 'Where to stay',
        intro: 'Browse a selection of places to stay and make the most of your time in the region.',
        sectionTitle: 'Accommodation',
        adviceLabel: 'Tip:',
        advice: 'We recommend booking early, especially if you are travelling during a busy period.',
        mapsLink: 'Get directions on Google Maps',
        airbnbLink: 'Find stays on Airbnb',
        iconCredit: 'Icons provided by',
        airbnbTitle: 'All Airbnb stays around Fulleren',
        accommodations: {
          sundgovienne: {
            description: 'An inn offering simply furnished rooms and suites with minibars, a bright restaurant and a garden with a pond (about 11 km from Fulleren).',
          },
          collin: {
            description: 'A relaxed hotel with modern rooms and a regional restaurant at the foot of Ferrette Castle (about 15 km from Fulleren).',
          },
          paysanne: {
            description: 'Rustic rooms above a restaurant or in an authentic 17th-century Alsatian farmhouse in Lutter (about 13 km from Fulleren).',
          },
          petitKohlberg: {
            description: 'Functional rooms and a panoramic restaurant overlooking the Sundgau in Lucelle (about 18 km from Fulleren).',
          },
          saintBrice: {
            description: 'A welcoming country inn known for its local cuisine, set amid nature in Oltingue (about 16 km from Fulleren).',
          },
          kuentzBix: {
            description: 'Simply furnished rooms, a traditional restaurant and an outdoor pool in Wittersdorf (about 14 km from Fulleren).',
          },
          airbnb: {
            description: 'Search for private stays, holiday cottages and apartments available nearby.',
          },
        },
      },
    },
  },
};

const storedLanguage = typeof window !== 'undefined'
  ? window.localStorage.getItem('wedding-language')
  : null;

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: storedLanguage === 'en' ? 'en' : 'fr',
    fallbackLng: 'fr',
    supportedLngs: ['fr', 'en'],
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
