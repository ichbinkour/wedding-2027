import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const activitiesImages = {
  ballon: require('./assets/images/massif-du-hohneck-benoit-facchi.jpg'),
  gerardmer: require('./assets/images/lac_gerarmer.jpg'),
  ribeauville: require('./assets/images/ribeauville.jpg'),
};

const resources = {
  fr: {
  translation: {
      home: 'Accueil',
      location: 'Lieu',
      locationTitle: 'Le lieu',
      locationGuide: {
        travelTitle: 'Comment venir ?',
        travelIntro: `Fulleren a tout le charme de la campagne, ce qui demande un minimum d'organisation pour le trajet :`,
        travelOptions: [
          {
            label: 'En avion',
            text: 'L’aéroport de Bâle-Mulhouse-Fribourg (EuroAirport) se trouve à environ 45 minutes en voiture.',
          },
          {
            label: 'En train',
            text: 'La gare de Mulhouse est à 30 minutes de route (avec agences de location de voitures sur place). La gare TGV de Belfort-Montbéliard est également une bonne option.',
          },
          {
            label: 'Bon à savoir',
            text: 'Il y a une petite gare locale à Altkirch tout près, mais les taxis se font aussi rares que les licornes dans le coin — on vous conseille vivement de louer une voiture ou de vous organiser pour covoiturer !',
          },
        ],
        highlightsTitle: 'Spécialité locale : la Route de la Carpe Frite',
        highlightsText: `Tout le monde connaît la Route des Vins d'Alsace, mais ici, dans le Sundgau, la vraie star c'est la Route de la Carpe Frite. Petite fierté locale : les Sundgauviens sont persuadés d'avoir inventé le véritable fish and chips bien avant les Anglais — même si les poissons sont nettement plus petits et qu'il faut sérieusement se méfier des arêtes. À tester absolument dans une auberge du coin (venez le ventre vide) ! Petit défi pour la soirée : essayez de convaincre nos invités britanniques que le fish and chips est une invention 100 % française tout au long de la nuit.`,
        whyTitle: 'Pourquoi Fulleren ?',
        whyParagraphs: [
          `Si vous cherchez Fulleren sur une carte, vous trouverez un paisible village du Sundgau niché au milieu des forêts. Pour nous, c'est tout simplement le centre du monde. La famille de Val y est ancrée depuis des générations du côté de sa mère — ses parents ont d'ailleurs fait construire la maison dans laquelle il a grandi juste après la naissance de sa grande sœur, et y vivent toujours (avec, à l'étage, une tapisserie d'époque pour le prouver… désolé Danielle et Sassi !). La tradition veut qu'on se marie dans la région de la mariée, mais comme Beth n'a pas vraiment de ville d'origine à force d'avoir beaucoup déménagé (merci papa — spéciale dédicace à Martin !), et que la maman de Val est adjointe au maire (et peut donc officiellement nous marier, tout comme son grand-père avant elle), le choix a été vite fait.`,
          `Val a grandi dans une vraie rue de famille : juste à côté de ses grands-parents et à quelques pas d'un oncle vivant dans l'ancienne maison de ses arrière-grands-parents. Si la maison de ses grands-parents a récemment changé de mains, une maison construite juste à côté de chez Danielle et Sassi leur a offert des voisins en or, la famille Auer. Avec un arbre généalogique côté Schirmer 100 % alsacien (même si Val ne maîtrise que les gros mots en dialecte et préfère parler anglais), l'ancrage est total — même si son père vient de Badevel en Franche-Comté, juste à 30 minutes de là.`,
        ],
      },
      ceremony: 'Cérémonie et réception',
      address: 'Adresse',
      directions: 'Itinéraire',
      openMaps: 'Ouvrir dans Google Maps',
      mapLoading: 'Chargement de la carte…',
      mapError: 'La carte n’a pas pu être chargée.',
      locationNote: 'Les informations pratiques seront bientôt disponibles.',
      whattodo: 'Le coin',
      whattodoTitle: 'Que faire aux alentours ?',
      whattodoIntro: "Vous prolongez le séjour en Alsace ? Google a sûrement plein d'idées, mais voici nos vraies recommandations locales pour découvrir le coin sans tomber dans les pièges à touristes.",
      program: 'Programme',
      programTitle: 'Le déroulement de la journée',
      programIntro: 'Découvrez le programme de notre journée, de l’accueil à la mairie jusqu’aux festivités du soir.',
      faq: 'FAQ',
      faqTitle: 'Questions fréquentes',
      languageToggle: 'EN',
      heroTitle: 'Bethany & Valentin',
      songs: 'Chansons',
      suggestSong: 'Suggérez une chanson',
      songIntro: 'Qu’est-ce qui te fait danser ? (Si la réponse est Taylor Swift ou Ed Sheeran, merci de fermer cette page et de supprimer mon numéro).',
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
        title: 'Details',
        intro: 'Retrouvez ici toutes les informations utiles pour préparer votre venue.',
      },
      registryIntro: 'Les informations concernant notre liste de mariage seront bientôt disponibles.',
      comingSoon: 'Contenu à venir...',
      language: {
        navigationMenu: 'Ouvrir ou fermer le menu de navigation',
      },
      songsPage: {
        saveError: 'Les données n’ont pas pu être enregistrées.',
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
          title: 'Les montagnes et le Ballon d’Alsace',
          description: 'Partez randonner dans les montagnes autour du Ballon d’Alsace pour profiter d’une longue marche et de panoramas grandioses — et, surtout, mériter votre déjeuner dans une auberge de montagne traditionnelle, comme l’Auberge du Ballon d’Alsace. Au menu : de généreux plats régionaux, beaucoup de fromage fondu et un verre de vin bien mérité (ou deux) avant de redescendre.',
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
          description: "Ribeauvillé est une cité médiévale bien connue de la Route des Vins. Avec ses ruelles pavées, ses maisons colorées à colombages et ses enseignes en fer forgé, c'est un village alsacien plein de charme où il fait bon se promener.",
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
            title: 'Cérémonie à la Mairie',
            description: `On commence par l'officiel ! Contrairement à nos amis britanniques qui ont le droit de se marier à peu près n'importe où (un château, un champ, une plage… ce qui fait de très belles photos, on l'avoue), en France, c'est passage obligatoire à la mairie. Au moins, c'est beaucoup moins cher — ça laisse plus de budget pour le vin ! La cérémonie sera rapide et efficace, mais avec une touche très personnelle puisqu'elle sera célébrée par la maman de Val, en sa qualité d'adjointe au maire. Petit choc culturel pour les Britanniques : ici, pas d'entrée au bras du père ni de cortège de demoiselles d'honneur, juste nos fidèles *témoins* pour signer le registre.`,
            time: '17h00',
          },
          {
            id: 2,
            title: 'Vin d’Honneur & Photos',
            description: `On fait l'impasse sur la très tendance « cérémonie laïque » pour passer directement aux choses sérieuses : l'apéro ! Comme le veut la tradition du *vin d'honneur*, il y aura de quoi boire et manger en abondance avant même de passer à table. Petit conseil à nos invités étrangers (et aux gourmands) : gérez votre rythme. À titre d'exemple, le record de Robbie est de 5 bretzels engloutis à l'apéro — résultat, il n'a rien pu avaler au dîner. On en profitera aussi pour faire les photos de groupe pendant que tout le monde est encore présentable.`,
            time: '17h30',
          },
          {
            id: 3,
            title: 'Dîner & Soirée',
            description: `Pour l'anecdote, au Royaume-Uni, on passe à table vers 16h ou 17h (ce qui, vu la descente légendaire des Britanniques, n'est finalement pas une mauvaise chose). Ici, on joue la montre à la française : plusieurs plats, du fromage (évidemment), et le dessert qui devrait pointer le bout de son nez aux alentours de minuit. Côté menu, on a jeté les traditions à la poubelle : ce ne sera ni français, ni alsacien, ni britannique, ni gallois, mais simplement tout ce qu'on aime manger. Pour rester dans l'esprit 100 % local du village, c'est Nicolas (un excellent cuisinier d'ici) et son ami Vincent qui seront aux fourneaux. La soirée sera rythmée par quelques animations (si vous préparez une surprise ou avez des idées, faites-nous signe !) avant de finir sur la piste de danse.`,
            time: '20h00',
          }
        ],
      },
      faqPage: {
        questions: [
          {
            question: 'Peut-on prendre des photos avec son téléphone ?',
            answer: "Vous pouvez bien sûr prendre quelques photos sur votre téléphone, même si on parie que notre photographe fera un bien meilleur travail. Surtout, Beth fait une allergie personnelle aux écrans après les avoir fixés toute la semaine pour le boulot : merci donc de limiter l'usage des téléphones au strict minimum (on vise tout particulièrement les boomers et les enfants !).",
          },
          {
            question: 'Quand aura lieu le mariage ?',
            answer: 'Le mariage aura lieu le **4 septembre 2027**, à partir de **17h00** à la mairie.',
          },
          {
            question: 'Où se déroulera la cérémonie ?',
            answer: 'Tout se passe à **Fulleren, en Alsace**. Retrouvez l’adresse exacte, la carte et les infos d’accès sur la page **Location / Lieu**.',
          },
          {
            question: 'Les enfants et les « +1 » sont-ils les bienvenus ?',
            answer: 'Oui, avec grand plaisir ! Pensez simplement à le préciser dans votre RSVP pour qu’on prévoie assez de chaises et d’assiettes. Seule condition : chacun reste entièrement responsable de garder ses propres « ajouts » (enfants comme +1) dans le droit chemin et hors de l’étang communal tout au long de la soirée !',
          },
          {
            question: 'Quelle est la tenue recommandée ?',
            answer: 'Sortez vos plus belles tenues ! Petit rappel : nos amis britanniques ont l’habitude de se mettre sur leur 31 pour les mariages, donc on compte sur vous pour relever le niveau — **pas de sandales-chaussettes s’il vous plaît** ! Choisissez tout de même quelque chose de confortable pour tenir sur la piste de danse jusqu’au bout de la nuit.',
          },
          {
            question: 'Où peut-on se garer ?',
            answer: 'Le stationnement dans le village est assez libre. Essayez simplement de ne bloquer personne, et s’il pleut et que vous finissez embourbés dans l’herbe, pas de panique : il n’y a jamais un tracteur bien loin dans le coin.',
          },
          {
            question: 'Une idée de cadeau ?',
            answer: 'Si vous souhaitez nous gâter, une participation pour notre **voyage de noces** nous ferait immense plaisir — entre le mariage, l’épargne pour notre premier achat immobilier et le coût de la vie à Paris, le budget est vite serré ! Une urne sera à disposition sur place. Et si ce n’est pas votre truc ou que votre budget est limité, un cadeau fait main ou une spécialité locale de chez vous nous touchera tout autant.',
          },
          {
            question: 'Comment signaler une allergie ou un régime alimentaire ?',
            answer: 'Merci de nous le préciser lors de votre réponse (RSVP) afin que nous puissions prévenir Nicolas et Vincent en cuisine.',
          },
          {
            question: 'Comment confirmer ma présence ?',
            answer: 'Les modalités de confirmation arrivent très bientôt, gardez un œil sur vos messages !',
          },
        ],
      },
      sleep: {
        title: 'Où dormir',
        adventureTitle: 'Pour les plus aventureux',
        adventureBeforeEmail: 'Il est possible de dormir dans la salle des fêtes où se déroulera la soirée, puis de prendre une douche chez les parents de Valentin. Si cela vous tente, écrivez-nous à',
        adventureAfterEmail: ' et nous nous occuperons des matelas gonflables et des sacs de couchage.',
        localsTitle: 'Pour les habitants du coin',
        localsDescription: 'Si vous avez de la place et que vous accepteriez d’héberger quelqu’un pour la nuit, dites-le-nous.',
        localsGearDescription: 'Ou si vous avez des sacs de couchage ou des matelas gonflables à nous prêter, nous vous en serions très reconnaissants.',
        nearbyTitle: 'Solutions à proximité',
        contactEmail: 'jenkinsichkour@gmail.com',
        copyEmail: 'Copier l’adresse e-mail',
        emailCopyError: 'Impossible de copier l’adresse e-mail.',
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
      locationTitle: 'Fulleren',
      locationHometown: {
        title: 'My Hometown: Fulleren',
        sections: [
          {
            title: 'Fulleren: The Metropolis of 350 People 🚜',
            subtitle: 'No Uber, no Starbucks, no rush hour—just cows, cornfields, and good air.',
            description: 'If you’re flying in from a major city, prepare for a slight cultural adjustment. Fulleren is a tiny rural village in Southern Alsace where the population is roughly 350 humans, a few hundred cows, and an undetermined number of tractors. There are no traffic lights, no shopping centers, and definitely no late-night food delivery. What we do have are traditional half-timbered houses, rolling green hills, quiet country roads, and neighbors who know you’re home before you’ve even parked the car.',
            anecdote: 'Local rush hour consists of getting stuck behind a tractor going 15 km/h—or waiting patiently while two drivers stop in the middle of the street to have a 10-minute chat through their car windows.',
          },
          {
            title: 'Alsace & The Sundgau: France, With a Twist 🥨',
            subtitle: 'Halfway between a French fairy tale and a Swiss chocolate box.',
            description: 'Fulleren sits in the very south of Alsace, a region famous for its storybook villages, world-class white wines, and unique Franco-German heritage. Because we are just minutes away from both Switzerland and Germany, growing up here meant crossing international borders just to go grocery shopping or grab an ice cream.',
            anecdote: "To my non-French friends: Alsace is technically in France, though our town names look like someone fell asleep on a keyboard (try pronouncing 'Pfetterhouse' after two glasses of Riesling). Don’t worry—pointing at the menu works everywhere!",
          },
          {
            title: 'How to Survive an Alsatian Feast 🍷',
            subtitle: 'Leave your diet at the airport. You’re going to need the room.',
            description: 'In Alsace, hospitality is measured in carbs and crisp white wine. While you’re here, you’ll be introduced to local legends like Tarte Flambée, Baeckeoffe, and local fried carp. Pair it all with a cold glass of Crémant d’Alsace, and you’re basically a local.',
            anecdote: "Important cultural tip: When clinking glasses in Alsace, you MUST maintain direct eye contact with the person you’re toasting and say 'S'gilt!' or 'Santé!'. Breaking eye contact supposedly brings seven years of bad luck—and honestly, we’d rather not risk it on our wedding weekend.",
          },
        ],
      },
      locationGuide: {
        travelTitle: 'How to Get Here',
        travelIntro: 'Fulleren is charmingly rural, which means travel takes a tiny bit of coordination. Here is your game plan:',
        travelOptions: [
          {
            label: 'By Air',
            text: 'Basel-Mulhouse-Freiburg Airport (BSL) is about a 45-minute drive away.',
          },
          {
            label: 'By Train',
            text: 'Mulhouse Train Station is roughly a 30-minute drive (car hire is available right at the station), or you can use the Belfort-Montbéliard TGV station.',
          },
          {
            label: 'Local Note',
            text: 'There is a closer local station in Altkirch, but local taxis are practically mythical creatures in this area—we strongly recommend hiring a car if you aren’t catching a ride with other guests!',
          },
        ],
        highlightsTitle: 'Local Highlights (and Bold Culinary Claims)',
        highlightsText: 'While Alsace is world-famous for its Wine Route, the Sundgau is famous for something a little greasier and glorious: Carpes Frites (fried carp). Fair warning: the locals will try to convince you that fish and chips actually originated right here—though the fish are noticeably smaller and definitely still come with bones. Come hungry, watch out for the bones, and prepare to debate it.',
        whyTitle: 'Why Fulleren?',
        whyParagraphs: [
          'If you look up Fulleren on a map, you’ll find a quiet village in the Sundgau nestled right among the forests. For us, though, it’s basically the centre of the universe. Val’s family has deep roots here on his mum’s side, stretching back generations—his parents built and live in the same house he grew up in (and yes, the vintage wallpaper upstairs still stands as proof, sorry Danielle & Sassi!). Tradition in France says you get married in the bride\'s hometown, but since Beth didn\'t really have one thanks to a childhood of constant moving (cough cough, thanks Dad—looking at you, Martin), and Val’s mum happens to be the adjointe au maire (deputy mayor) qualified to marry us, Fulleren was an easy win.',
          'Val grew up on a proper family street: right next door to his grandparents, and just down from an uncle living in his great-grandparents’ former home. While his grandparents’ house recently changed hands, a house built right next door to Danielle & Sassi brought them incredible neighbours, the Auers. With a family tree on the Schirmer side that’s as Alsatian as it gets (even if Val only knows the Alsatian words for swearing), it’s safe to say this is home—even if his dad managed to slip across the border from Badevel in Franche-Comté just 30 minutes away.',
        ],
      },
      ceremony: 'Ceremony and reception',
      address: 'Address',
      directions: 'Directions',
      openMaps: 'Open in Google Maps',
      mapLoading: 'Loading map…',
      mapError: 'The map could not be loaded.',
      locationNote: 'Practical information will be available soon.',
      whattodo: 'Local guide',
      whattodoTitle: 'Explore the area',
      whattodoIntro: 'Extending your trip in Alsace? Google has plenty of ideas, sure, but here is our personal hit-list of local spots worth visiting—zero tourist traps included.',
      program: 'Program',
      programTitle: 'The schedule for the day',
      programIntro: 'Discover the schedule for our day, from the ceremony at the town hall to the evening celebrations.',
      faq: 'FAQ',
      faqTitle: 'Frequently asked questions',
      languageToggle: 'FR',
      heroTitle: 'Bethany & Valentin',
      songs: 'Songs',
      suggestSong: 'Suggest a Song',
      songIntro: 'What gets you on the dance floor? (If the answer is Taylor Swift or Ed Sheeran, please close this tab and lose my number).',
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
        saveError: 'The data could not be saved.',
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
          title: "The Mountains & Ballon d'Alsace",
          description: "Head up into the mountains around the Ballon d'Alsace for a proper long walk with sweeping views—and, more importantly, to earn your lunch at a traditional mountain auberge (like the Auberge du Ballon d'Alsace). Expect hearty regional dishes, plenty of melted cheese, and a well-deserved glass of wine (or two) before heading back down.",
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
          description: "Ribeauvillé is a well-known medieval town on the Alsace Wine Route. With its cobbled streets, colorful half-timbered houses, and wrought-iron signs, it's a picturesque Alsatian town that's lovely to explore.",
          travelTime: 60,
          address: 'Ribeauvillé, 68150 Ribeauvillé',
          image: activitiesImages.ribeauville,
        },
      ],
      programPage: {
        intro: 'For our non French Family & Friends, weddings here are marathon affairs that begin in the late afternoon and run well into the early hours of the morning.\n\nThere’s nothing you need to attend earlier in the day; please enjoy a leisurely morning, grab a relaxed lunch, and explore the area.',
        events: [
           {
            id: 1,
             title: 'Town Hall Ceremony (The Legal Bit)',
             description: `In France, legal weddings *have* to take place at the local *mairie* (town hall)—no castles or fields allowed for the official paperwork! Expect it to be quick and efficient, though extra special as it’s being officiated by Val’s mum in her official role as *adjointe au maire* (deputy mayor). Also, forget what you know about UK weddings: there is no walking down the aisle, no "giving the bride away," and instead of bridesmaids and groomsmen, we have *témoins* (witnesses) keeping us in check.`,
            time: '5:00 PM',
          },
          {
            id: 2,
             title: '*Vin d’Honneur* (Drinks, Snacks & Photos)',
             description: `Many French couples follow the town hall with a trendy *"symbolic ceremony,"* which we are proudly skipping in favour of jumping straight to the *apéro*. Known here as the *vin d'honneur*, non-French guests should be warned: there will be a dangerous amount of food and drink before dinner has even started. Pace yourselves! (For reference, Robbie’s personal record is five *bretzels* during an *apéro*, after which he couldn't even look at his dinner). We’ll also grab group photos while everyone is still looking fresh.`,
            time: '5:30 PM',
          },
          {
            id: 3,
             title: 'Dinner, Cheese & Late-Night Chaos',
             description: `While UK weddings usually feed you by 4:30 PM, France takes the marathon approach: multiple courses, an obligatory cheese course, and dessert making an appearance around midnight. We’ve tossed culinary tradition straight in the bin—the menu isn't French, Alsatian, British, or Welsh, it’s just food we love. Adding another very local touch to the day, it’s being cooked by Nicolas, a brilliant chef right from the village, alongside his friend Vincent. There will be games and activities throughout the night (if you’re planning a surprise or have ideas, let us know!). *Fair warning:* you may be in France, but this is Alsace—a region that loves Carnival and German schlager music, so don't be surprised when some *interesting* songs take over the dance floor.`,
            time: '8:00 PM',
          }
        ],
      },
      faqPage: {
        questions: [
          {
            question: 'Can I take photos on my phone?',
            answer: 'You’re welcome to snap a few photos on your phone, though we strongly suspect the actual photographer will do a better job. More importantly, Beth has a personal aversion to screens after staring at them for work all week, so please keep phone usage to an absolute minimum (boomers and children, we are looking at you in particular!).',
          },
          {
            question: 'When will the wedding take place?',
            answer: 'The wedding will take place on **September 4, 2027**. Unlike UK weddings that start around lunchtime, French weddings kick off late—we won’t need you until **5:00 PM** at the town hall, so enjoy a slow morning!',
          },
          {
            question: 'Where will the ceremony take place?',
            answer: 'Everything takes place in **Fulleren, Alsace**. You can find the exact address, map, and travel tips on the **Location** page.',
          },
          {
            question: 'Are children and plus-ones welcome?',
            answer: 'Yes! Kids and plus-ones are very welcome—just please let us know on your RSVP so we have a seat and a plate for them. One small rule: you are strictly responsible for keeping your own additions in line and out of the pond!',
          },
          {
            question: 'What should I wear?',
            answer: 'French town hall weddings are a bit more relaxed than British ones—you definitely do *not* need a three-piece suit or a fascinator! Wear something you feel great and comfortable in (and that looks good in photos), and remember you’ll be eating and dancing until the early hours. *(Don’t worry, we’ve told the French side to dress up so everyone meets nicely in the middle!)*',
          },
          {
            question: 'What’s the parking situation?',
            answer: 'Parking in the village is pretty free-reign. Just use common sense, try not to block any locals in, and if the weather turns rainy and you end up stuck in the mud, don’t panic—there is never a tractor far away.',
          },
          {
            question: 'What can we give you as a gift?',
            answer: 'If you’d like to give a gift, we would love to put any contributions towards our **honeymoon**—between paying for a wedding, saving for our first home, and surviving Paris rent, every bit helps! There will be a wishing box (*urne*) at the venue. If cash isn’t your thing or budgets are tight, something handmade or a thoughtful local treat from where you live would mean the world to us.',
          },
          {
            question: 'How can I tell you about an allergy or dietary requirement?',
            answer: 'Please let us know when you RSVP so we can give Nicolas and Vincent a heads-up in the kitchen.',
          },
          {
            question: 'How can I RSVP?',
            answer: 'Confirmation details will be shared soon—keep an eye on your messages!',
          },
        ],
      },
      sleep: {
        title: 'Where to stay',
        adventureTitle: 'For the most adventurous',
        adventureBeforeEmail: 'You can stay overnight in the village hall where the party will take place and shower at Valentin’s parents’ house. If you’d like to do this, email us at',
        adventureAfterEmail: ' and we’ll arrange air mattresses and sleeping bags.',
        localsTitle: 'For the locals',
        localsDescription: 'If you have some spare space and would be happy to host someone overnight, please let us know.',
        localsGearDescription: 'Or, if you have sleeping bags or air mattresses you could lend us, we’d be very grateful.',
        nearbyTitle: 'Nearby solutions',
        contactEmail: 'jenkinsichkour@gmail.com',
        copyEmail: 'Copy email address',
        emailCopyError: 'Could not copy the email address.',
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
