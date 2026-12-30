/**
 * Page titles and meta descriptions for every language, keyed by the path
 * without the locale. Used for the search snippet and for social previews.
 */
export type SeoCopy = { title: string; description: string };

export const SEO_COPY: Record<string, Record<string, SeoCopy>> = {
  en: {
    '': {
      title: 'Barcelona Chauffeur Service | Barcelona Taxi Transfer',
      description:
        'Book a private chauffeur in Barcelona for airport, cruise port, station and city transfers. Check your price online and reserve before you travel.',
    },
    '/about-us': {
      title: 'About Us | Barcelona Taxi Transfer',
      description:
        'Meet Barcelona Taxi Transfer, a private transfer company for airport pickups, cruise connections, city rides and sightseeing tours in Barcelona.',
    },
    '/airport-transfers': {
      title: 'Barcelona Airport Transfers to City Centre & Hotels',
      description:
        'Book private Barcelona airport transfers from T1 or T2 to the city centre, your hotel or the cruise port. See your price online before you travel.',
    },
    '/city-transfers': {
      title: 'Barcelona City Transfers with a Private Driver',
      description:
        'Private door-to-door transfers across Barcelona, between hotels, restaurants, venues and nearby towns. Check your price and book online.',
    },
    '/cruise-port-transfers': {
      title: 'Barcelona Cruise Port to Airport & City Transfers',
      description:
        'Private transfers from Barcelona cruise port to the airport, city centre or your hotel, and back to your ship. Book online before you sail.',
    },
    '/sants-station-transfers': {
      title: 'Barcelona Sants Station Transfers | AVE Train Pickup',
      description:
        'Private transfers between Barcelona Sants station and your hotel, the airport or cruise port. Book a pickup to match your AVE, TGV or Ouigo train.',
    },
    '/city-tours': {
      title: 'Private City Tours in Barcelona with a Driver',
      description:
        'See Sagrada Família, Park Güell and the Gothic Quarter on a private Barcelona tour with your own driver. Half-day, full-day and custom routes.',
    },
    '/fleet': {
      title: 'Barcelona Chauffeur Fleet: Sedans, Vans & Groups',
      description:
        'Compare our Barcelona transfer vehicles, from economy sedans to executive cars, vans and group transport. Check seats and luggage, then book.',
    },
    '/famous-places': {
      title: 'Famous Places in Barcelona to Visit by Private Car',
      description:
        'Plan your visit to Sagrada Família, Park Güell, Casa Batlló, Montjuïc and more. See how long to allow and book a private ride to each place.',
    },
    '/custom-quote': {
      title: 'Custom Barcelona Transfer Quote for Groups & Events',
      description:
        'Ask for a quote for group travel, events, multi-day trips or journeys outside Barcelona. Send your route and dates to our transfer team.',
    },
    '/book': {
      title: 'Book a Transfer from Barcelona Airport or Cruise Port',
      description:
        'Book your transfer from Barcelona Airport, the cruise port, Sants station or your hotel. Choose a vehicle, see the price and reserve online.',
    },
    '/manage-booking': {
      title: 'Manage Your Booking | Barcelona Taxi Transfer',
      description:
        'Find your Barcelona Taxi Transfer reservation with your booking reference and email or phone number.',
    },
    '/contact-us': {
      title: 'Contact Us | Barcelona Taxi Transfer',
      description:
        'Contact Barcelona Taxi Transfer by phone, email or online form for help with a booking, a pickup or a question about your journey.',
    },
    '/faq': {
      title: 'Barcelona Airport & Cruise Transfer FAQ',
      description:
        'Answers about Barcelona airport and cruise transfers: where to meet your driver, delayed flights, waiting time, child seats and cancellations.',
    },
    '/terms-and-conditions': {
      title: 'Terms and Conditions | Barcelona Taxi Transfer',
      description:
        'Read the terms for booking with Barcelona Taxi Transfer, including pricing, waiting time, luggage and vehicle capacity.',
    },
    '/privacy-policy': {
      title: 'Privacy Policy | Barcelona Taxi Transfer',
      description:
        'How Barcelona Taxi Transfer collects, uses and protects your personal data when you book a transfer or contact us.',
    },
    '/cancellation-refund-policy': {
      title: 'Cancellation & Refund Policy | Barcelona Taxi Transfer',
      description:
        'How to cancel or change a Barcelona Taxi Transfer booking, when refunds apply and what happens if your airline cancels your flight.',
    },
  },
  es: {
    '': {
      title: 'Chófer Privado en Barcelona | Barcelona Taxi Transfer',
      description:
        'Reserva un chófer privado en Barcelona para traslados al aeropuerto, puerto de cruceros, estación y ciudad. Consulta tu precio online antes de viajar.',
    },
    '/about-us': {
      title: 'Sobre Nosotros | Barcelona Taxi Transfer',
      description:
        'Conoce Barcelona Taxi Transfer, empresa de traslados privados al aeropuerto, puerto de cruceros, ciudad y tours por Barcelona.',
    },
    '/airport-transfers': {
      title: 'Traslados Aeropuerto de Barcelona al Centro y Hoteles',
      description:
        'Reserva traslados privados desde el aeropuerto de Barcelona, T1 o T2, al centro, tu hotel o el puerto de cruceros. Consulta tu precio online.',
    },
    '/city-transfers': {
      title: 'Traslados por Barcelona con Conductor Privado',
      description:
        'Traslados privados puerta a puerta por Barcelona, entre hoteles, restaurantes, eventos y municipios cercanos. Consulta tu precio y reserva online.',
    },
    '/cruise-port-transfers': {
      title: 'Traslados Puerto de Cruceros de Barcelona al Aeropuerto',
      description:
        'Traslados privados desde el puerto de cruceros de Barcelona al aeropuerto, al centro o a tu hotel, y de vuelta a tu barco. Reserva online.',
    },
    '/sants-station-transfers': {
      title: 'Traslados desde la Estación de Barcelona Sants',
      description:
        'Traslados privados entre la estación de Sants y tu hotel, el aeropuerto o el puerto de cruceros. Reserva según la hora de tu tren.',
    },
    '/city-tours': {
      title: 'Tours Privados por Barcelona con Conductor',
      description:
        'Visita la Sagrada Família, el Park Güell y el Barrio Gótico en un tour privado con conductor. Medio día, día completo o ruta a medida.',
    },
    '/fleet': {
      title: 'Flota con Chófer en Barcelona: Coches y Furgonetas',
      description:
        'Compara nuestros vehículos en Barcelona: berlinas, coches ejecutivos, furgonetas y transporte de grupos. Consulta plazas y equipaje y reserva.',
    },
    '/famous-places': {
      title: 'Lugares Famosos de Barcelona para Visitar en Coche',
      description:
        'Planifica tu visita a la Sagrada Família, el Park Güell, la Casa Batlló, Montjuïc y más. Consulta el tiempo de visita y reserva tu traslado.',
    },
    '/custom-quote': {
      title: 'Presupuesto de Traslados en Barcelona para Grupos',
      description:
        'Pide presupuesto para grupos, eventos, viajes de varios días o trayectos fuera de Barcelona. Envíanos tu ruta y tus fechas.',
    },
    '/book': {
      title: 'Reservar Traslado desde el Aeropuerto de Barcelona',
      description:
        'Reserva tu traslado desde el aeropuerto, el puerto de cruceros, la estación de Sants o tu hotel. Elige vehículo, consulta el precio y reserva.',
    },
    '/manage-booking': {
      title: 'Gestionar Tu Reserva | Barcelona Taxi Transfer',
      description:
        'Consulta tu reserva de Barcelona Taxi Transfer con tu referencia y tu correo electrónico o teléfono.',
    },
    '/contact-us': {
      title: 'Contacto | Barcelona Taxi Transfer',
      description:
        'Contacta con Barcelona Taxi Transfer por teléfono, correo o formulario para resolver dudas sobre tu reserva, recogida o viaje.',
    },
    '/faq': {
      title: 'Preguntas sobre Traslados en Barcelona: Aeropuerto y Puerto',
      description:
        'Respuestas sobre traslados en Barcelona: dónde encontrar a tu conductor, vuelos con retraso, tiempo de espera, sillas infantiles y cancelaciones.',
    },
    '/terms-and-conditions': {
      title: 'Términos y Condiciones | Barcelona Taxi Transfer',
      description:
        'Lee las condiciones de reserva de Barcelona Taxi Transfer: precios, tiempo de espera, equipaje y capacidad de los vehículos.',
    },
    '/privacy-policy': {
      title: 'Política de Privacidad | Barcelona Taxi Transfer',
      description:
        'Cómo recoge, usa y protege Barcelona Taxi Transfer tus datos personales al reservar un traslado o contactar con nosotros.',
    },
    '/cancellation-refund-policy': {
      title: 'Cancelación y Reembolso | Barcelona Taxi Transfer',
      description:
        'Cómo cancelar o cambiar una reserva de Barcelona Taxi Transfer, cuándo hay reembolso y qué ocurre si la aerolínea cancela tu vuelo.',
    },
  },
  de: {
    '': {
      title: 'Privater Chauffeur in Barcelona | Barcelona Taxi Transfer',
      description:
        'Buchen Sie einen privaten Chauffeur in Barcelona für Flughafen, Kreuzfahrthafen, Bahnhof und Stadt. Preis vor der Reise online prüfen.',
    },
    '/about-us': {
      title: 'Über uns | Barcelona Taxi Transfer',
      description:
        'Lernen Sie Barcelona Taxi Transfer kennen: private Transfers zum Flughafen, zum Kreuzfahrthafen und in der Stadt sowie Touren in Barcelona.',
    },
    '/airport-transfers': {
      title: 'Flughafentransfer Barcelona ins Zentrum und zum Hotel',
      description:
        'Privater Flughafentransfer in Barcelona ab T1 oder T2 ins Zentrum, zum Hotel oder zum Kreuzfahrthafen. Preis online prüfen und vorab buchen.',
    },
    '/city-transfers': {
      title: 'Stadttransfers in Barcelona mit privatem Fahrer',
      description:
        'Private Transfers von Tür zu Tür in Barcelona, zwischen Hotels, Restaurants, Veranstaltungen und Nachbarorten. Preis prüfen und online buchen.',
    },
    '/cruise-port-transfers': {
      title: 'Transfer Kreuzfahrthafen Barcelona zum Flughafen',
      description:
        'Private Transfers vom Kreuzfahrthafen Barcelona zum Flughafen, ins Zentrum oder zum Hotel und zurück zum Schiff. Jetzt online buchen.',
    },
    '/sants-station-transfers': {
      title: 'Transfer ab Bahnhof Barcelona Sants',
      description:
        'Private Transfers zwischen dem Bahnhof Sants und Ihrem Hotel, dem Flughafen oder dem Kreuzfahrthafen. Abholung passend zu Ihrem Zug buchen.',
    },
    '/city-tours': {
      title: 'Private Stadttouren in Barcelona mit Fahrer',
      description:
        'Sagrada Família, Park Güell und Gotisches Viertel auf einer privaten Tour mit eigenem Fahrer. Halbtags, ganztags oder individuell.',
    },
    '/fleet': {
      title: 'Chauffeur-Flotte Barcelona: Limousinen und Vans',
      description:
        'Vergleichen Sie unsere Fahrzeuge in Barcelona: Limousinen, Business-Klasse, Vans und Gruppentransport. Plätze und Gepäck prüfen und buchen.',
    },
    '/famous-places': {
      title: 'Berühmte Orte in Barcelona bequem mit Fahrer besuchen',
      description:
        'Planen Sie Ihren Besuch von Sagrada Família, Park Güell, Casa Batlló, Montjuïc und mehr. Besuchsdauer ansehen und private Fahrt buchen.',
    },
    '/custom-quote': {
      title: 'Transfer-Angebot Barcelona für Gruppen und Events',
      description:
        'Fragen Sie ein Angebot für Gruppen, Events, mehrtägige Reisen oder Fahrten außerhalb Barcelonas an. Senden Sie uns Route und Termine.',
    },
    '/book': {
      title: 'Transfer ab Flughafen Barcelona online buchen',
      description:
        'Buchen Sie Ihren Transfer ab Flughafen, Kreuzfahrthafen, Bahnhof Sants oder Hotel. Fahrzeug wählen, Preis sehen und online reservieren.',
    },
    '/manage-booking': {
      title: 'Buchung verwalten | Barcelona Taxi Transfer',
      description:
        'Rufen Sie Ihre Buchung bei Barcelona Taxi Transfer mit Buchungsnummer und E-Mail-Adresse oder Telefonnummer auf.',
    },
    '/contact-us': {
      title: 'Kontakt | Barcelona Taxi Transfer',
      description:
        'Kontaktieren Sie Barcelona Taxi Transfer per Telefon, E-Mail oder Formular bei Fragen zu Buchung, Abholung oder Fahrt.',
    },
    '/faq': {
      title: 'Häufige Fragen zu Transfers in Barcelona',
      description:
        'Antworten zu Transfers in Barcelona: Treffpunkt mit dem Fahrer, verspätete Flüge, Wartezeit, Kindersitze und Stornierung.',
    },
    '/terms-and-conditions': {
      title: 'Allgemeine Geschäftsbedingungen | Barcelona Taxi Transfer',
      description:
        'Lesen Sie die Buchungsbedingungen von Barcelona Taxi Transfer zu Preisen, Wartezeit, Gepäck und Fahrzeugkapazität.',
    },
    '/privacy-policy': {
      title: 'Datenschutz | Barcelona Taxi Transfer',
      description:
        'So erhebt, nutzt und schützt Barcelona Taxi Transfer Ihre personenbezogenen Daten bei Buchung und Kontaktaufnahme.',
    },
    '/cancellation-refund-policy': {
      title: 'Stornierung und Erstattung | Barcelona Taxi Transfer',
      description:
        'So stornieren oder ändern Sie eine Buchung, wann es eine Erstattung gibt und was gilt, wenn die Airline Ihren Flug streicht.',
    },
  },
  fr: {
    '': {
      title: 'Chauffeur Privé à Barcelone | Barcelona Taxi Transfer',
      description:
        'Réservez un chauffeur privé à Barcelone pour l’aéroport, le port de croisière, la gare et la ville. Consultez votre prix en ligne avant de partir.',
    },
    '/about-us': {
      title: 'À Propos | Barcelona Taxi Transfer',
      description:
        'Découvrez Barcelona Taxi Transfer, société de transferts privés pour l’aéroport, le port de croisière, la ville et les visites à Barcelone.',
    },
    '/airport-transfers': {
      title: 'Transferts Aéroport de Barcelone vers Centre et Hôtels',
      description:
        'Réservez un transfert privé depuis l’aéroport de Barcelone, T1 ou T2, vers le centre, votre hôtel ou le port de croisière. Prix visible en ligne.',
    },
    '/city-transfers': {
      title: 'Transferts à Barcelone avec Chauffeur Privé',
      description:
        'Transferts privés porte à porte à Barcelone, entre hôtels, restaurants, événements et communes voisines. Voyez votre prix et réservez en ligne.',
    },
    '/cruise-port-transfers': {
      title: 'Transfert Port de Croisière de Barcelone – Aéroport',
      description:
        'Transferts privés du port de croisière de Barcelone vers l’aéroport, le centre ou votre hôtel, et retour au navire. Réservez en ligne.',
    },
    '/sants-station-transfers': {
      title: 'Transferts depuis la Gare de Barcelona Sants',
      description:
        'Transferts privés entre la gare de Sants et votre hôtel, l’aéroport ou le port de croisière. Réservez selon l’horaire de votre train.',
    },
    '/city-tours': {
      title: 'Visites Privées de Barcelone avec Chauffeur',
      description:
        'Sagrada Família, Park Güell et Quartier Gothique en visite privée avec votre chauffeur. Demi-journée, journée complète ou sur mesure.',
    },
    '/fleet': {
      title: 'Flotte avec Chauffeur à Barcelone : Berlines et Vans',
      description:
        'Comparez nos véhicules à Barcelone : berlines, voitures executive, vans et transport de groupe. Vérifiez places et bagages, puis réservez.',
    },
    '/famous-places': {
      title: 'Lieux Célèbres de Barcelone à Visiter en Voiture',
      description:
        'Préparez votre visite de la Sagrada Família, du Park Güell, de la Casa Batlló, de Montjuïc et plus. Voyez la durée et réservez votre trajet.',
    },
    '/custom-quote': {
      title: 'Devis Transfert à Barcelone pour Groupes et Événements',
      description:
        'Demandez un devis pour un groupe, un événement, un voyage de plusieurs jours ou un trajet hors de Barcelone. Envoyez itinéraire et dates.',
    },
    '/book': {
      title: 'Réserver un Transfert depuis l’Aéroport de Barcelone',
      description:
        'Réservez votre transfert depuis l’aéroport, le port de croisière, la gare de Sants ou votre hôtel. Choisissez un véhicule et voyez le prix.',
    },
    '/manage-booking': {
      title: 'Gérer Votre Réservation | Barcelona Taxi Transfer',
      description:
        'Retrouvez votre réservation Barcelona Taxi Transfer avec votre référence et votre e-mail ou numéro de téléphone.',
    },
    '/contact-us': {
      title: 'Contact | Barcelona Taxi Transfer',
      description:
        'Contactez Barcelona Taxi Transfer par téléphone, e-mail ou formulaire pour toute question sur une réservation, une prise en charge ou un trajet.',
    },
    '/faq': {
      title: 'Questions Fréquentes sur les Transferts à Barcelone',
      description:
        'Réponses sur les transferts à Barcelone : lieu de rencontre, vols retardés, temps d’attente, sièges enfant et annulation.',
    },
    '/terms-and-conditions': {
      title: 'Conditions Générales | Barcelona Taxi Transfer',
      description:
        'Lisez les conditions de réservation de Barcelona Taxi Transfer : prix, temps d’attente, bagages et capacité des véhicules.',
    },
    '/privacy-policy': {
      title: 'Politique de Confidentialité | Barcelona Taxi Transfer',
      description:
        'Comment Barcelona Taxi Transfer collecte, utilise et protège vos données personnelles lors d’une réservation ou d’un contact.',
    },
    '/cancellation-refund-policy': {
      title: 'Annulation et Remboursement | Barcelona Taxi Transfer',
      description:
        'Comment annuler ou modifier une réservation, quand un remboursement est possible et que faire si votre vol est annulé.',
    },
  },
  it: {
    '': {
      title: 'Autista Privato a Barcellona | Barcelona Taxi Transfer',
      description:
        'Prenota un autista privato a Barcellona per aeroporto, porto crociere, stazione e città. Controlla il prezzo online prima di partire.',
    },
    '/about-us': {
      title: 'Chi Siamo | Barcelona Taxi Transfer',
      description:
        'Scopri Barcelona Taxi Transfer, società di trasferimenti privati per aeroporto, porto crociere, città e tour a Barcellona.',
    },
    '/airport-transfers': {
      title: 'Transfer Aeroporto di Barcellona per Centro e Hotel',
      description:
        'Prenota un transfer privato dall’aeroporto di Barcellona, T1 o T2, al centro, al tuo hotel o al porto crociere. Controlla il prezzo online.',
    },
    '/city-transfers': {
      title: 'Trasferimenti a Barcellona con Autista Privato',
      description:
        'Trasferimenti privati porta a porta a Barcellona, tra hotel, ristoranti, eventi e comuni vicini. Controlla il prezzo e prenota online.',
    },
    '/cruise-port-transfers': {
      title: 'Transfer Porto Crociere di Barcellona – Aeroporto',
      description:
        'Trasferimenti privati dal porto crociere di Barcellona all’aeroporto, al centro o al tuo hotel, e ritorno alla nave. Prenota online.',
    },
    '/sants-station-transfers': {
      title: 'Transfer dalla Stazione di Barcelona Sants',
      description:
        'Trasferimenti privati tra la stazione di Sants e il tuo hotel, l’aeroporto o il porto crociere. Prenota in base all’orario del treno.',
    },
    '/city-tours': {
      title: 'Tour Privati di Barcellona con Autista',
      description:
        'Visita Sagrada Família, Park Güell e Quartiere Gotico con un tour privato e il tuo autista. Mezza giornata, giornata intera o su misura.',
    },
    '/fleet': {
      title: 'Flotta con Autista a Barcellona: Berline e Van',
      description:
        'Confronta i nostri veicoli a Barcellona: berline, auto executive, van e trasporto gruppi. Controlla posti e bagagli, poi prenota.',
    },
    '/famous-places': {
      title: 'Luoghi Famosi di Barcellona da Visitare in Auto',
      description:
        'Organizza la visita a Sagrada Família, Park Güell, Casa Batlló, Montjuïc e altro. Controlla la durata e prenota il tuo tragitto privato.',
    },
    '/custom-quote': {
      title: 'Preventivo Transfer a Barcellona per Gruppi ed Eventi',
      description:
        'Richiedi un preventivo per gruppi, eventi, viaggi di più giorni o tragitti fuori Barcellona. Inviaci percorso e date.',
    },
    '/book': {
      title: 'Prenota un Transfer dall’Aeroporto di Barcellona',
      description:
        'Prenota il transfer da aeroporto, porto crociere, stazione di Sants o hotel. Scegli il veicolo, controlla il prezzo e prenota online.',
    },
    '/manage-booking': {
      title: 'Gestisci la Prenotazione | Barcelona Taxi Transfer',
      description:
        'Trova la tua prenotazione Barcelona Taxi Transfer con il codice di riferimento e l’e-mail o il numero di telefono.',
    },
    '/contact-us': {
      title: 'Contatti | Barcelona Taxi Transfer',
      description:
        'Contatta Barcelona Taxi Transfer per telefono, e-mail o modulo online per domande su prenotazione, ritiro o viaggio.',
    },
    '/faq': {
      title: 'Domande Frequenti sui Transfer a Barcellona',
      description:
        'Risposte sui transfer a Barcellona: dove incontrare l’autista, voli in ritardo, tempo di attesa, seggiolini e cancellazioni.',
    },
    '/terms-and-conditions': {
      title: 'Termini e Condizioni | Barcelona Taxi Transfer',
      description:
        'Leggi le condizioni di prenotazione di Barcelona Taxi Transfer: prezzi, tempo di attesa, bagagli e capacità dei veicoli.',
    },
    '/privacy-policy': {
      title: 'Informativa sulla Privacy | Barcelona Taxi Transfer',
      description:
        'Come Barcelona Taxi Transfer raccoglie, usa e protegge i tuoi dati personali quando prenoti o ci contatti.',
    },
    '/cancellation-refund-policy': {
      title: 'Cancellazione e Rimborso | Barcelona Taxi Transfer',
      description:
        'Come cancellare o modificare una prenotazione, quando è previsto il rimborso e cosa succede se la compagnia cancella il volo.',
    },
  },
  ar: {
    '': {
      title: 'سائق خاص في برشلونة | Barcelona Taxi Transfer',
      description:
        'احجز سائقًا خاصًا في برشلونة للتنقل من وإلى المطار وميناء الرحلات البحرية ومحطة القطار وداخل المدينة. اطّلع على السعر عبر الإنترنت قبل السفر.',
    },
    '/about-us': {
      title: 'من نحن | Barcelona Taxi Transfer',
      description:
        'تعرّف على Barcelona Taxi Transfer، شركة نقل خاص للمطار وميناء الرحلات البحرية والتنقل داخل المدينة والجولات السياحية في برشلونة.',
    },
    '/airport-transfers': {
      title: 'نقل خاص من مطار برشلونة إلى وسط المدينة والفنادق',
      description:
        'احجز نقلًا خاصًا من مطار برشلونة، المبنى 1 أو 2، إلى وسط المدينة أو فندقك أو ميناء الرحلات البحرية. اطّلع على السعر عبر الإنترنت.',
    },
    '/city-transfers': {
      title: 'التنقل داخل برشلونة مع سائق خاص',
      description:
        'نقل خاص من الباب إلى الباب داخل برشلونة بين الفنادق والمطاعم والفعاليات والبلدات القريبة. اطّلع على السعر واحجز عبر الإنترنت.',
    },
    '/cruise-port-transfers': {
      title: 'نقل من ميناء الرحلات البحرية في برشلونة إلى المطار',
      description:
        'نقل خاص من ميناء الرحلات البحرية في برشلونة إلى المطار أو وسط المدينة أو فندقك، والعودة إلى سفينتك. احجز عبر الإنترنت.',
    },
    '/sants-station-transfers': {
      title: 'نقل خاص من محطة برشلونة سانتس',
      description:
        'نقل خاص بين محطة سانتس وفندقك أو المطار أو ميناء الرحلات البحرية. احجز موعدًا يناسب وقت وصول قطارك.',
    },
    '/city-tours': {
      title: 'جولات خاصة في برشلونة مع سائق',
      description:
        'زُر ساغرادا فاميليا وبارك غويل والحي القوطي في جولة خاصة مع سائقك. نصف يوم أو يوم كامل أو مسار حسب الطلب.',
    },
    '/fleet': {
      title: 'أسطول سيارات مع سائق في برشلونة',
      description:
        'قارن بين سياراتنا في برشلونة: سيارات سيدان وسيارات تنفيذية وفانات ونقل المجموعات. تحقق من المقاعد والأمتعة ثم احجز.',
    },
    '/famous-places': {
      title: 'أشهر معالم برشلونة وزيارتها بسيارة خاصة',
      description:
        'خطّط لزيارة ساغرادا فاميليا وبارك غويل وكازا باتيو ومونتجويك وغيرها. اعرف مدة الزيارة واحجز رحلة خاصة إلى كل معلم.',
    },
    '/custom-quote': {
      title: 'عرض سعر لنقل المجموعات والفعاليات في برشلونة',
      description:
        'اطلب عرض سعر للمجموعات أو الفعاليات أو الرحلات لعدة أيام أو خارج برشلونة. أرسل لنا المسار والتواريخ.',
    },
    '/book': {
      title: 'احجز نقلًا من مطار برشلونة عبر الإنترنت',
      description:
        'احجز رحلتك من المطار أو ميناء الرحلات البحرية أو محطة سانتس أو فندقك. اختر السيارة واطّلع على السعر واحجز عبر الإنترنت.',
    },
    '/manage-booking': {
      title: 'إدارة الحجز | Barcelona Taxi Transfer',
      description:
        'اعرض حجزك لدى Barcelona Taxi Transfer باستخدام رقم الحجز والبريد الإلكتروني أو رقم الهاتف.',
    },
    '/contact-us': {
      title: 'تواصل معنا | Barcelona Taxi Transfer',
      description:
        'تواصل مع Barcelona Taxi Transfer عبر الهاتف أو البريد الإلكتروني أو النموذج للاستفسار عن الحجز أو الاستقبال أو الرحلة.',
    },
    '/faq': {
      title: 'أسئلة شائعة عن النقل الخاص في برشلونة',
      description:
        'إجابات عن النقل في برشلونة: مكان لقاء السائق، وتأخر الرحلات الجوية، ووقت الانتظار، ومقاعد الأطفال، وإلغاء الحجز.',
    },
    '/terms-and-conditions': {
      title: 'الشروط والأحكام | Barcelona Taxi Transfer',
      description:
        'اقرأ شروط الحجز لدى Barcelona Taxi Transfer: الأسعار ووقت الانتظار والأمتعة وسعة السيارات.',
    },
    '/privacy-policy': {
      title: 'سياسة الخصوصية | Barcelona Taxi Transfer',
      description:
        'كيف تجمع Barcelona Taxi Transfer بياناتك الشخصية وتستخدمها وتحميها عند الحجز أو التواصل معنا.',
    },
    '/cancellation-refund-policy': {
      title: 'الإلغاء واسترداد المبلغ | Barcelona Taxi Transfer',
      description:
        'كيفية إلغاء الحجز أو تعديله، ومتى يمكن استرداد المبلغ، وماذا يحدث إذا ألغت شركة الطيران رحلتك.',
    },
  },
  zh: {
    '': {
      title: '巴塞罗那私人司机服务 | Barcelona Taxi Transfer',
      description:
        '预订巴塞罗那私人司机，提供机场、邮轮码头、火车站和市区接送。出发前即可在线查看价格并预订。',
    },
    '/about-us': {
      title: '关于我们 | Barcelona Taxi Transfer',
      description:
        '了解 Barcelona Taxi Transfer：在巴塞罗那提供机场、邮轮码头、市区私人接送和观光包车服务的公司。',
    },
    '/airport-transfers': {
      title: '巴塞罗那机场接送：市中心与酒店',
      description:
        '预订巴塞罗那机场 T1 或 T2 航站楼的私人接送，前往市中心、酒店或邮轮码头。可在线查看价格并提前预订。',
    },
    '/city-transfers': {
      title: '巴塞罗那市区私人司机接送',
      description:
        '巴塞罗那市区门到门私人接送，往返酒店、餐厅、活动场地和周边城镇。在线查看价格并预订。',
    },
    '/cruise-port-transfers': {
      title: '巴塞罗那邮轮码头至机场接送',
      description:
        '从巴塞罗那邮轮码头前往机场、市中心或酒店的私人接送，也可送您返回邮轮。在线预订。',
    },
    '/sants-station-transfers': {
      title: '巴塞罗那圣茨火车站接送',
      description:
        '往返圣茨火车站与酒店、机场或邮轮码头的私人接送。可根据您的列车时间预订接站。',
    },
    '/city-tours': {
      title: '巴塞罗那私人包车观光游',
      description:
        '由专属司机陪同，私人游览圣家堂、奎尔公园和哥特区。可选半日、全日或定制路线。',
    },
    '/fleet': {
      title: '巴塞罗那专车车队：轿车与商务车',
      description:
        '比较我们在巴塞罗那的车型：轿车、行政专车、商务车和团体用车。查看座位和行李数量后即可预订。',
    },
    '/famous-places': {
      title: '巴塞罗那著名景点私人用车游览',
      description:
        '规划圣家堂、奎尔公园、巴特罗之家、蒙特惠奇山等景点的行程。查看建议游览时间并预订私人用车。',
    },
    '/custom-quote': {
      title: '巴塞罗那团体与活动用车报价',
      description:
        '为团体出行、活动、多日行程或巴塞罗那以外的路线申请报价。请发送您的路线和日期。',
    },
    '/book': {
      title: '在线预订巴塞罗那机场接送',
      description:
        '预订从机场、邮轮码头、圣茨火车站或酒店出发的接送。选择车型、查看价格并在线预订。',
    },
    '/manage-booking': {
      title: '管理预订 | Barcelona Taxi Transfer',
      description:
        '使用预订编号和电子邮箱或电话号码，查看您在 Barcelona Taxi Transfer 的预订。',
    },
    '/contact-us': {
      title: '联系我们 | Barcelona Taxi Transfer',
      description:
        '通过电话、电子邮件或在线表单联系 Barcelona Taxi Transfer，咨询预订、接送或行程问题。',
    },
    '/faq': {
      title: '巴塞罗那接送服务常见问题',
      description:
        '关于巴塞罗那接送的解答：与司机会面的地点、航班延误、等候时间、儿童座椅和取消预订。',
    },
    '/terms-and-conditions': {
      title: '条款与条件 | Barcelona Taxi Transfer',
      description:
        '阅读 Barcelona Taxi Transfer 的预订条款，包括价格、等候时间、行李和车辆载客量。',
    },
    '/privacy-policy': {
      title: '隐私政策 | Barcelona Taxi Transfer',
      description:
        '了解您在预订或联系我们时，Barcelona Taxi Transfer 如何收集、使用和保护您的个人数据。',
    },
    '/cancellation-refund-policy': {
      title: '取消与退款政策 | Barcelona Taxi Transfer',
      description:
        '了解如何取消或更改预订、何时可以退款，以及航空公司取消航班时的处理方式。',
    },
  },
};
