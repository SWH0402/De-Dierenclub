const defaultPageMeta = {
  en: {
    title: "De Dierenclub Pet Sitting | Trusted Dog Walker & Pet Sitter in Amsterdam",
    description: "Professional pet sitting and dog walking in Amsterdam Zuid. Dog walking, overnight pet sitting, drop-in visits and grooming. 58 five-star reviews. Book online."
  },
  nl: {
    title: "De Dierenclub Pet Sitting | Betrouwbare Hondenuitlaatservice & Huisdierenoppas Amsterdam",
    description: "Betrouwbare en liefdevolle huisdierenoppas en hondenuitlaatservice in Amsterdam. Ideaal voor expats en Nederlanders die op zoek zijn naar een vertrouwde oppas voor hun hond of kat."
  },
  es: {
    title: "De Dierenclub Pet Sitting | Paseador de Perros y Cuidador de Mascotas de Confianza en Ámsterdam",
    description: "Cuidado de mascotas y paseo de perros confiable y cariñoso en Ámsterdam. Perfecto para expatriados y locales que buscan un cuidador de mascotas de confianza para su perro o gato."
  }
};

const pageMeta = window.PAGE_META || defaultPageMeta;

const translations = {
  nav_home: { en: "Home", nl: "Home", es: "Inicio" },
  nav_services: { en: "Services", nl: "Diensten", es: "Servicios" },
  nav_about: { en: "About", nl: "Over mij", es: "Sobre mí" },
  nav_pricing: { en: "Pricing", nl: "Prijzen", es: "Precios" },
  nav_book: { en: "Book", nl: "Boeken", es: "Reservar" },
  nav_contact: { en: "Contact", nl: "Contact", es: "Contacto" },

  header_book_btn: { en: "New Client", nl: "Nieuwe Klant", es: "Cliente Nuevo" },
  header_login_btn: { en: "Client Login", nl: "Klantenlogin", es: "Iniciar Sesión" },
  cta_new_client_btn: { en: "New Client? Book Now", nl: "Nieuwe klant? Boek nu", es: "¿Cliente nuevo? Reserva ahora" },
  cta_returning_client_btn: { en: "Returning Client? Log In", nl: "Bestaande klant? Log in", es: "¿Cliente existente? Inicia sesión" },
  menu_open: { en: "Open menu", nl: "Menu openen", es: "Abrir menú" },
  menu_close: { en: "Close menu", nl: "Menu sluiten", es: "Cerrar menú" },

  hero_badge_line1: { en: "Save More", nl: "Bespaar Meer", es: "Ahorra Más" },
  hero_badge_line2_prefix: { en: "with", nl: "met", es: "con" },
  hero_promo_heading: { en: "Members Save on Every Visit", nl: "Leden Besparen op Elk Bezoek", es: "Los Miembros Ahorran en Cada Visita" },
  hero_promo_copy: { en: "Join Paw Pass for better rates, or refer a friend and you both save €15.", nl: "Word lid van Paw Pass voor betere tarieven, of verwijs een vriend en jullie besparen allebei €15.", es: "Únete a Paw Pass para mejores tarifas, o recomienda a un amigo y ambos ahorran €15." },
  hero_promo_btn: { en: "View Paw Pass Plans", nl: "Bekijk Paw Pass Opties", es: "Ver Planes de Paw Pass" },
  hero_promo_secondary: { en: "Refer a Friend", nl: "Verwijs een Vriend", es: "Refiere a un Amigo" },
  scroll_indicator_label: { en: "Scroll to explore", nl: "Scroll om te ontdekken", es: "Desplázate para explorar" },

  services_title: { en: "Services", nl: "Diensten", es: "Servicios" },
  services_lede: { en: "Thoughtful, hands-on care because your pet deserves nothing less.", nl: "Zorgzame, persoonlijke aandacht, omdat je huisdier niet minder verdient.", es: "Cuidado atento y personal, porque tu mascota no merece menos." },

  service_walking_title: { en: "Dog Walking", nl: "Hondenuitlaatservice", es: "Paseo de Perros" },
  service_walking_desc: { en: "Fresh air, exercise, and plenty of sniffing time. Private walks for your dog or dogs only, tailored to their energy level and pace.", nl: "Frisse lucht, beweging en volop tijd om te snuffelen. Privéwandelingen voor alleen jouw hond(en), afgestemd op hun energieniveau en tempo.", es: "Aire fresco, ejercicio y mucho tiempo para olfatear. Paseos privados solo para tu perro o perros, adaptados a su nivel de energía y ritmo." },
  service_petsitting_title: { en: "Pet Sitting", nl: "Huisoppas", es: "Cuidado en Casa" },
  service_petsitting_desc: { en: "Overnight stays at your home so your pets keep their normal routine. Ideal for longer trips or pets who do best with constant company.", nl: "Overnachtingen bij jou thuis, zodat je huisdieren hun normale routine behouden. Ideaal voor langere reizen of huisdieren die het best gedijen bij voortdurend gezelschap.", es: "Estancias nocturnas en tu casa para que tus mascotas mantengan su rutina normal. Ideal para viajes más largos o mascotas que están mejor con compañía constante." },
  service_dropin_title: { en: "Drop-in Visits", nl: "Bezoekjes aan huis", es: "Visitas a Domicilio" },
  service_dropin_desc: { en: "At home check-in for feeding, water, playtime, and medication. Great for cats, puppies, or a midday visit.", nl: "Bezoekje thuis voor eten, water, speeltijd en medicatie. Ideaal voor katten, puppy's of een tussendoortje in de middag.", es: "Visita en casa para alimentar, agua, tiempo de juego y medicación. Perfecta para gatos, cachorros o una visita a mediodía." },
  service_grooming_title: { en: "Grooming", nl: "Vachtverzorging", es: "Peluquería" },
  service_grooming_desc: { en: "Bath and nail trims at your home, keeping your pet clean and comfortable without the stress of leaving the house.", nl: "Bad en nagels knippen bij jou thuis, zodat je huisdier schoon en comfortabel blijft zonder de stress van de deur uit te moeten.", es: "Baño y corte de uñas en tu casa, manteniendo a tu mascota limpia y cómoda sin el estrés de salir de casa." },
  service_book_btn: { en: "Book Now", nl: "Boek Nu", es: "Reservar Ahora" },

  about_title: { en: "About Me", nl: "Over Mij", es: "Sobre Mí" },
  about_p1: { en: "Hi, I'm Stephanie.", nl: "Hoi, ik ben Stephanie.", es: "Hola, soy Stephanie." },
  about_p2: { en: "I've spent years inside veterinary clinics as a veterinary technician, worked in animal health pharmaceuticals, and studied veterinary care formally. But the reason clients trust me with their home and their pet is simpler than that: I genuinely love animals, and it shows.", nl: "Ik heb jarenlang in dierenklinieken gewerkt als dierenartsassistente, ervaring opgedaan in de farmaceutische sector voor diergezondheid, en een formele opleiding in diergeneeskundige zorg gevolgd. Maar de reden dat klanten mij hun huis en hun huisdier toevertrouwen is simpeler dan dat: ik hou oprecht van dieren, en dat is te merken.", es: "He pasado años dentro de clínicas veterinarias como técnica veterinaria, trabajé en el sector farmacéutico de salud animal, y estudié formalmente el cuidado veterinario. Pero la razón por la que los clientes me confían su casa y su mascota es más simple que eso: amo genuinamente a los animales, y se nota." },
  about_p3: { en: "Handing over your key to someone you've just met takes real trust. I don't take that lightly. Every pet I care for gets treated as if they were my own, because in the time they're with me, they are.", nl: "Je sleutel geven aan iemand die je net hebt ontmoet vraagt echt vertrouwen. Dat neem ik niet licht op. Elk huisdier waar ik voor zorg wordt behandeld alsof het mijn eigen huisdier is, want in de tijd dat ze bij mij zijn, zijn ze dat ook.", es: "Entregar tu llave a alguien que acabas de conocer requiere confianza real. No me lo tomo a la ligera. Cada mascota que cuido es tratada como si fuera mía, porque durante el tiempo que están conmigo, lo son." },
  about_p4: { en: "I come to your home because research backs what most pet owners already feel: animals are calmer, eat better, and recover faster in their own environment. No kennels, no strangers, no disruption to their routine.", nl: "Ik kom naar jouw huis omdat onderzoek bevestigt wat de meeste huisdiereigenaren al aanvoelen: dieren zijn rustiger, eten beter en herstellen sneller in hun eigen omgeving. Geen kennels, geen vreemden, geen verstoring van hun routine.", es: "Voy a tu casa porque las investigaciones respaldan lo que la mayoría de los dueños de mascotas ya sienten: los animales están más tranquilos, comen mejor y se recuperan más rápido en su propio entorno. Sin residencias, sin desconocidos, sin alteraciones en su rutina." },
  about_p5: { en: "Based in Amsterdam Zuid, caring for pets across Amsterdam.", nl: "Gevestigd in Amsterdam Zuid, met zorg voor huisdieren in heel Amsterdam.", es: "Con base en Ámsterdam Zuid, cuidando mascotas en todo Ámsterdam." },

  reviews_title: { en: "Reviews", nl: "Recensies", es: "Opiniones" },
  reviews_stat: { en: "58 five-star reviews across Rover and TrustedHousesitters", nl: "58 vijfsterrenrecensies op Rover en TrustedHousesitters", es: "58 opiniones de cinco estrellas en Rover y TrustedHousesitters" },
  reviews_platforms_label: { en: "Read more reviews, or leave one of your own:", nl: "Lees meer recensies, of laat er zelf een achter:", es: "Lee más opiniones, o deja la tuya:" },
  reviews_google_link: { en: "Leave a Google Review", nl: "Laat een Google-review achter", es: "Deja una reseña en Google" },

  contact_title: { en: "Get in Touch", nl: "Neem Contact Op", es: "Contacto" },
  contact_lede: { en: "Tell me about your pet", nl: "Vertel me over je huisdier", es: "Cuéntame sobre tu mascota" },
  label_name: { en: "Name", nl: "Naam", es: "Nombre" },
  label_email: { en: "Email", nl: "E-mail", es: "Correo electrónico" },
  label_message: { en: "Message", nl: "Bericht", es: "Mensaje" },
  placeholder_name: { en: "Your name", nl: "Je naam", es: "Tu nombre" },
  placeholder_email: { en: "you@example.com", nl: "jij@voorbeeld.com", es: "tu@ejemplo.com" },
  placeholder_message: { en: "Tell me about your pet and what you're looking for...", nl: "Vertel me over je huisdier en wat je zoekt...", es: "Cuéntame sobre tu mascota y qué estás buscando..." },
  submit_btn: { en: "Send Inquiry", nl: "Verstuur Aanvraag", es: "Enviar Consulta" },
  form_sending: { en: "Sending...", nl: "Versturen...", es: "Enviando..." },
  form_note: { en: "Thanks! Your message has been sent — I'll get back to you soon.", nl: "Bedankt! Je bericht is verzonden — ik neem snel contact met je op.", es: "¡Gracias! Tu mensaje ha sido enviado — me pondré en contacto contigo pronto." },
  form_error: { en: "Something went wrong — please try again, or email me directly at stephanie@dedierenclub.nl.", nl: "Er ging iets mis — probeer het opnieuw, of mail me rechtstreeks op stephanie@dedierenclub.nl.", es: "Algo salió mal — inténtalo de nuevo, o escríbeme directamente a stephanie@dedierenclub.nl." },
  whatsapp_btn: { en: "Message on WhatsApp", nl: "Bericht via WhatsApp", es: "Mensaje por WhatsApp" },

  pricing_hero_title: { en: "Pricing", nl: "Prijzen", es: "Precios" },
  pricing_hero_lede: { en: "Simple, transparent pricing because your pet's care should never come with surprises.", nl: "Eenvoudige, transparante prijzen, want de zorg voor je huisdier mag nooit voor verrassingen zorgen.", es: "Precios simples y transparentes, porque el cuidado de tu mascota nunca debería tener sorpresas." },
  pricing_col_service: { en: "Service", nl: "Dienst", es: "Servicio" },
  pricing_col_price: { en: "Price", nl: "Prijs", es: "Precio" },
  pricing_col_size: { en: "Size", nl: "Grootte", es: "Tamaño" },

  pricing_walking_note: { en: "(Private walks for your dog or dogs only. No other dogs from other households.)", nl: "(Privéwandelingen voor alleen jouw hond(en). Geen andere honden van andere huishoudens.)", es: "(Paseos privados solo para tu perro o perros. Sin otros perros de otros hogares.)" },
  pricing_walk30: { en: "30-minute walk", nl: "Wandeling van 30 minuten", es: "Paseo de 30 minutos" },
  pricing_walk60: { en: "60-minute walk", nl: "Wandeling van 60 minuten", es: "Paseo de 60 minutos" },
  pricing_extra_dog: { en: "Additional dog", nl: "Extra hond", es: "Perro adicional" },

  pricing_dropin_title: { en: "Drop-In Visits", nl: "Oppasbezoeken", es: "Visitas a Domicilio" },
  pricing_dropin_note: { en: "(feeding, playtime, litter/potty, medication administration included)", nl: "(voeren, speeltijd, kattenbak/uitlaten, medicatie toedienen inbegrepen)", es: "(alimentación, tiempo de juego, arenero/paseo, administración de medicación incluidos)" },
  pricing_dogs_label: { en: "Dogs:", nl: "Honden:", es: "Perros:" },
  pricing_cats_label: { en: "Cats:", nl: "Katten:", es: "Gatos:" },
  pricing_visit30: { en: "30-minute visit", nl: "Bezoek van 30 minuten", es: "Visita de 30 minutos" },
  pricing_visit60: { en: "60-minute visit", nl: "Bezoek van 60 minuten", es: "Visita de 60 minutos" },
  pricing_extra_cat: { en: "Additional cat", nl: "Extra kat", es: "Gato adicional" },

  pricing_overnight_title: { en: "Overnight Pet Sitting", nl: "Nachtoppas", es: "Cuidado Nocturno de Mascotas" },
  pricing_overnight_note: { en: "(In-home overnight care including feeding, playtime, litter/potty, and medication administration.)", nl: "(Overnachting bij jou thuis, inclusief voeren, speeltijd, kattenbak/uitlaten en medicatie toedienen.)", es: "(Cuidado nocturno en tu casa, incluyendo alimentación, tiempo de juego, arenero/paseo y administración de medicación.)" },
  pricing_overnight_dog: { en: "Overnight stay (dog)", nl: "Overnachting (hond)", es: "Cuidado nocturno (perro)" },
  pricing_overnight_cat: { en: "Overnight stay (cat)", nl: "Overnachting (kat)", es: "Cuidado nocturno (gato)" },

  pricing_grooming_title: { en: "Grooming Add-Ons", nl: "Extra Vachtverzorging", es: "Servicios de Peluquería" },
  pricing_bath_dog_label: { en: "Bath (dog, by size):", nl: "Bad (hond, op grootte):", es: "Baño (perro, según tamaño):" },
  pricing_bath_dog_note: { en: "(Shampoo and rinse, blow dry, brush, ear wipe, and deodorising spritz.)", nl: "(Shampoo en spoelen, föhnen, borstelen, oren schoonvegen en een verfrissende spray.)", es: "(Champú y enjuague, secado, cepillado, limpieza de oídos y spray desodorizante.)" },
  pricing_size_small: { en: "Small (up to 10kg)", nl: "Klein (tot 10kg)", es: "Pequeño (hasta 10kg)" },
  pricing_size_medium: { en: "Medium (10–25kg)", nl: "Middelgroot (10-25kg)", es: "Mediano (10–25kg)" },
  pricing_size_large: { en: "Large (25–40kg)", nl: "Groot (25-40kg)", es: "Grande (25–40kg)" },
  pricing_size_xl: { en: "Extra Large (40kg+)", nl: "Extra groot (40kg+)", es: "Extra grande (40kg+)" },
  pricing_bath_cat: { en: "Bath (cat, any size)", nl: "Bad (kat, alle groottes)", es: "Baño (gato, cualquier tamaño)" },
  pricing_nail_dog: { en: "Nail trim (dog)", nl: "Nagels knippen (hond)", es: "Corte de uñas (perro)" },
  pricing_nail_cat: { en: "Nail trim (cat)", nl: "Nagels knippen (kat)", es: "Corte de uñas (gato)" },

  pricing_other_title: { en: "Additional Fees", nl: "Extra Kosten", es: "Cargos Adicionales" },
  pricing_holiday: { en: "Holiday surcharge", nl: "Feestdagentoeslag", es: "Recargo por días festivos" },
  pricing_vet_transport: { en: "Vet visit / medication pickup transport", nl: "Vervoer dierenarts / medicatie ophalen", es: "Transporte a veterinario / recogida de medicación" },

  pricing_cta_lede_2: { en: "Book now and travel knowing they're in good hands.", nl: "Boek nu en reis met een gerust hart, wetende dat ze in goede handen zijn.", es: "Reserva ahora y viaja sabiendo que está en buenas manos." },
  book_title: { en: "Book a Visit", nl: "Boek een Afspraak", es: "Reservar una Visita" },
  book_lede: { en: "Whether it's your first time booking or you're a familiar face, getting started takes less than a minute.", nl: "Of het nu je eerste boeking is of je een bekend gezicht bent, je bent binnen een minuut klaar.", es: "Ya sea tu primera reserva o ya me conoces, empezar toma menos de un minuto." },

  pawpass_eyebrow: { en: "Membership", nl: "Lidmaatschap", es: "Membresía" },
  pawpass_lede: { en: "Better rates and little extras for pets who are part of the family.", nl: "Betere tarieven en kleine extra's voor huisdieren die bij het gezin horen.", es: "Mejores tarifas y pequeños extras para mascotas que son parte de la familia." },
  pawpass_per_month: { en: " / month", nl: " / maand", es: " / mes" },
  pawpass_join_prefix: { en: "Join", nl: "Word lid van", es: "Únete a" },
  pawpass_popular_badge: { en: "Most Popular", nl: "Meest Gekozen", es: "Más Popular" },

  pawpass_essential_title: { en: "Essential", nl: "Essentieel", es: "Esencial" },
  pawpass_essential_perk1: { en: "10% off all services", nl: "10% korting op alle diensten", es: "10% de descuento en todos los servicios" },
  pawpass_essential_perk2: { en: "Priority booking", nl: "Voorrang bij boekingen", es: "Reservas prioritarias" },
  pawpass_essential_perk3: { en: "No holiday surcharge on stays under 3 days", nl: "Geen feestdagentoeslag bij verblijven korter dan 3 dagen", es: "Sin recargo por días festivos en estancias de menos de 3 días" },

  pawpass_plus_title: { en: "Plus", nl: "Plus", es: "Plus" },
  pawpass_plus_perk1: { en: "15% off all services", nl: "15% korting op alle diensten", es: "15% de descuento en todos los servicios" },
  pawpass_plus_perk2: { en: "1 free nail trim per month", nl: "1 gratis nagelknipbeurt per maand", es: "1 corte de uñas gratis al mes" },
  pawpass_plus_perk3: { en: "Holiday surcharge waived", nl: "Feestdagentoeslag vervalt", es: "Recargo por días festivos eliminado" },
  pawpass_plus_perk4: { en: "Early access to holiday dates", nl: "Eerder toegang tot feestdagen", es: "Acceso anticipado a fechas festivas" },

  pawpass_premier_title: { en: "Premier", nl: "Premier", es: "Premier" },
  pawpass_premier_perk1: { en: "20% off all services", nl: "20% korting op alle diensten", es: "20% de descuento en todos los servicios" },
  pawpass_premier_perk2: { en: "1 free 30 minute walk per month", nl: "1 gratis wandeling van 30 minuten per maand", es: "1 paseo gratis de 30 minutos al mes" },
  pawpass_premier_perk3: { en: "Holiday surcharge always waived", nl: "Feestdagentoeslag vervalt altijd", es: "Recargo por días festivos siempre eliminado" },
  pawpass_premier_perk4: { en: "Priority same day availability", nl: "Voorrang bij beschikbaarheid op dezelfde dag", es: "Prioridad en disponibilidad el mismo día" },
  pawpass_premier_perk5: { en: "Monthly welfare update with photos", nl: "Maandelijkse update over het welzijn met foto's", es: "Actualización mensual de bienestar con fotos" },

  refer_heading: { en: "Love us? Share us.", nl: "Blij met ons? Vertel het verder.", es: "¿Te encantamos? Cuéntaselo a otros." },
  refer_copy: { en: "Refer a friend and you both get €15 off your next booking.", nl: "Verwijs een vriend door en jullie krijgen allebei €15 korting op de volgende boeking.", es: "Recomienda a un amigo y ambos obtienen €15 de descuento en su próxima reserva." },
  refer_step1: { en: "1. Tell a friend", nl: "1. Vertel het een vriend", es: "1. Cuéntale a un amigo" },
  refer_step2: { en: "2. They mention your name", nl: "2. Die noemt jouw naam", es: "2. Él o ella menciona tu nombre" },
  refer_step3: { en: "3. You both save €15", nl: "3. Jullie besparen allebei €15", es: "3. Ambos ahorran €15" },
  refer_btn: { en: "Refer a Friend", nl: "Verwijs een Vriend", es: "Refiere a un Amigo" },

  teaser_pawpass_desc: { en: "Save on every visit and get a few perks along the way.", nl: "Bespaar op elk bezoek en krijg daarbij nog wat extra's.", es: "Ahorra en cada visita y obtén algunos extras adicionales." },
  teaser_pawpass_btn: { en: "View Plans", nl: "Bekijk Opties", es: "Ver Planes" },
  teaser_refer_title: { en: "Refer a Friend", nl: "Verwijs een Vriend", es: "Refiere a un Amigo" },
  teaser_refer_desc: { en: "Earn €15 credit for every friend who books.", nl: "Verdien €15 tegoed voor elke vriend die boekt.", es: "Gana €15 de crédito por cada amigo que reserve." },
  teaser_refer_btn: { en: "Refer Now", nl: "Verwijs Nu", es: "Refiere Ahora" },

  footer_text: { en: "Serving Amsterdam, Netherlands 🐾", nl: "Actief in Amsterdam, Nederland 🐾", es: "Sirviendo a Ámsterdam, Países Bajos 🐾" },

  availability_popup_heading: { en: "December Bookings Are Closed", nl: "December is volgeboekt", es: "Las reservas de diciembre están cerradas" },
  availability_popup_body: { en: "I am not accepting new requests from December 3rd to January 4th. January spots are filling up, so reach out now to reserve yours. We can't wait to care for your pets in the new year!", nl: "Ik neem geen nieuwe aanvragen aan van 3 december tot 4 januari. Plekken voor januari vullen snel, dus neem nu contact op om uw plek te reserveren. Ik kan niet wachten om in het nieuwe jaar weer voor uw huisdieren te zorgen!", es: "No estoy aceptando nuevas solicitudes del 3 de diciembre al 4 de enero. Los espacios de enero se están llenando, así que contáctame ahora para reservar el tuyo. ¡Estoy deseando cuidar de tus mascotas en el nuevo año!" },
  availability_popup_btn: { en: "Got It", nl: "Begrepen", es: "Entendido" },
  availability_popup_close: { en: "Close", nl: "Sluiten", es: "Cerrar" },

  back_home_btn: { en: "Back to Home", nl: "Terug naar Home", es: "Volver al Inicio" },
  optional_tag: { en: "(Optional)", nl: "(Optioneel)", es: "(Opcional)" },

  intake_label_name: { en: "Name", nl: "Naam", es: "Nombre" },
  intake_placeholder_name: { en: "Your full name", nl: "Je volledige naam", es: "Tu nombre completo" },
  intake_label_phone: { en: "Phone or WhatsApp", nl: "Telefoon of WhatsApp", es: "Teléfono o WhatsApp" },
  intake_placeholder_phone: { en: "Your phone or WhatsApp number", nl: "Je telefoon of WhatsApp nummer", es: "Tu número de teléfono o WhatsApp" },
  intake_label_email: { en: "Email", nl: "Email", es: "Correo Electrónico" },
  intake_placeholder_email: { en: "you@example.com", nl: "jij@voorbeeld.nl", es: "tu@ejemplo.com" },
  intake_label_service: { en: "Service Needed", nl: "Gewenste Dienst", es: "Servicio Necesario" },
  intake_option_select: { en: "Please choose", nl: "Maak een keuze", es: "Por favor elige" },
  intake_label_start_date: { en: "Start Date", nl: "Startdatum", es: "Fecha de Inicio" },
  intake_label_end_date: { en: "End Date", nl: "Einddatum", es: "Fecha de Finalización" },
  intake_label_request_notes: { en: "Anything Else", nl: "Nog Iets Anders", es: "Algo Más" },
  intake_placeholder_request_notes: { en: "Share any extra details about your request", nl: "Deel extra details over je aanvraag", es: "Comparte cualquier detalle adicional sobre tu solicitud" },
  intake_agree_data: { en: "I consent to De Dierenclub storing these details to provide care for my pet", nl: "Ik ga ermee akkoord dat De Dierenclub deze gegevens bewaart om voor mijn huisdier te zorgen", es: "Doy mi consentimiento para que De Dierenclub guarde estos datos para cuidar de mi mascota" },
  intake_sending: { en: "Sending...", nl: "Versturen...", es: "Enviando..." },
  intake_error: { en: "Something went wrong. Please try again or email me directly at stephanie@dedierenclub.nl.", nl: "Er ging iets mis. Probeer het opnieuw of mail me rechtstreeks op stephanie@dedierenclub.nl.", es: "Algo salió mal. Inténtalo de nuevo o escríbeme directamente a stephanie@dedierenclub.nl." },

  newclient_hero_eyebrow: { en: "New Client", nl: "Nieuwe Klant", es: "Cliente Nuevo" },
  newclient_hero_title: { en: "New Client Intake", nl: "Intake Nieuwe Klant", es: "Formulario de Cliente Nuevo" },
  newclient_hero_lede: { en: "Tell me about you and your pet so your first booking goes smoothly.", nl: "Vertel me over jou en je huisdier zodat je eerste boeking soepel verloopt.", es: "Cuéntame sobre ti y tu mascota para que tu primera reserva sea perfecta." },

  newclient_section_about_you: { en: "About You", nl: "Over Jou", es: "Sobre Ti" },
  newclient_section_about_pet: { en: "About Your Pet", nl: "Over Je Huisdier", es: "Sobre Tu Mascota" },
  newclient_section_health: { en: "Health and Care", nl: "Gezondheid en Verzorging", es: "Salud y Cuidado" },
  newclient_section_request: { en: "Your Request", nl: "Je Aanvraag", es: "Tu Solicitud" },
  newclient_section_finally: { en: "Finally", nl: "Tot Slot", es: "Finalmente" },

  newclient_label_address: { en: "Address in Amsterdam", nl: "Adres in Amsterdam", es: "Dirección en Ámsterdam" },
  newclient_placeholder_address: { en: "Street, number, and postcode", nl: "Straat, huisnummer en postcode", es: "Calle, número y código postal" },

  newclient_pet_label: { en: "Pet", nl: "Huisdier", es: "Mascota" },
  newclient_add_pet: { en: "Add Another Pet", nl: "Voeg Nog een Huisdier Toe", es: "Añadir Otra Mascota" },
  newclient_remove_pet: { en: "Remove this pet", nl: "Verwijder dit huisdier", es: "Eliminar esta mascota" },

  newclient_label_pet_name: { en: "Pet Name", nl: "Naam Huisdier", es: "Nombre de la Mascota" },
  newclient_placeholder_pet_name: { en: "Your pet's name", nl: "De naam van je huisdier", es: "El nombre de tu mascota" },
  newclient_label_species: { en: "Species", nl: "Diersoort", es: "Especie" },
  newclient_option_dog: { en: "Dog", nl: "Hond", es: "Perro" },
  newclient_option_cat: { en: "Cat", nl: "Kat", es: "Gato" },
  newclient_option_other: { en: "Other", nl: "Anders", es: "Otro" },
  newclient_label_breed: { en: "Breed", nl: "Ras", es: "Raza" },
  newclient_placeholder_breed: { en: "Your pet's breed", nl: "Het ras van je huisdier", es: "La raza de tu mascota" },
  newclient_label_age: { en: "Age", nl: "Leeftijd", es: "Edad" },
  newclient_placeholder_age: { en: "For example 3 years", nl: "Bijvoorbeeld 3 jaar", es: "Por ejemplo 3 años" },
  newclient_label_spayed: { en: "Spayed or Neutered", nl: "Gesteriliseerd of Gecastreerd", es: "Esterilizado o Castrado" },
  newclient_option_yes: { en: "Yes", nl: "Ja", es: "Sí" },
  newclient_option_no: { en: "No", nl: "Nee", es: "No" },
  newclient_option_notsure: { en: "Not Sure", nl: "Niet Zeker", es: "No Estoy Seguro" },

  newclient_label_vet_clinic: { en: "Vet Clinic Name", nl: "Naam Dierenarts", es: "Nombre de la Clínica Veterinaria" },
  newclient_placeholder_vet_clinic: { en: "Your vet clinic's name", nl: "De naam van je dierenarts", es: "El nombre de tu clínica veterinaria" },
  newclient_label_vet_phone: { en: "Vet Clinic Phone", nl: "Telefoon Dierenarts", es: "Teléfono de la Clínica Veterinaria" },
  newclient_placeholder_vet_phone: { en: "Your vet clinic's phone number", nl: "Het telefoonnummer van je dierenarts", es: "El número de teléfono de tu clínica veterinaria" },
  newclient_label_medications: { en: "Medications and Allergies", nl: "Medicatie en Allergieën", es: "Medicamentos y Alergias" },
  newclient_placeholder_medications: { en: "List any medications or allergies", nl: "Vermeld eventuele medicatie of allergieën", es: "Enumera cualquier medicamento o alergia" },
  newclient_label_routine: { en: "Feeding and Walking Routine", nl: "Voeding en Uitlaatroutine", es: "Rutina de Alimentación y Paseo" },
  newclient_placeholder_routine: { en: "Describe a typical day for your pet", nl: "Beschrijf een typische dag voor je huisdier", es: "Describe un día típico para tu mascota" },
  newclient_label_behavior: { en: "Behavior Notes", nl: "Opmerkingen over Gedrag", es: "Notas de Comportamiento" },
  newclient_placeholder_behavior: { en: "Reactivity, fears, or anything I should know", nl: "Reactiviteit, angsten of iets anders dat ik moet weten", es: "Reactividad, miedos o algo que deba saber" },

  newclient_label_how_heard: { en: "How Did You Hear About Us", nl: "Hoe Heb Je Ons Gevonden", es: "Cómo Nos Conociste" },
  newclient_placeholder_how_heard: { en: "For example Google, Instagram, or a friend", nl: "Bijvoorbeeld Google, Instagram of een vriend", es: "Por ejemplo Google, Instagram o un amigo" },
  newclient_label_referred_by: { en: "Who Referred You", nl: "Wie Heeft Je Doorverwezen", es: "Quién Te Refirió" },
  newclient_placeholder_referred_by: { en: "Optional", nl: "Optioneel", es: "Opcional" },
  newclient_agree_terms_prefix: { en: "I agree to the", nl: "Ik ga akkoord met de", es: "Acepto los" },
  newclient_terms_link: { en: "service terms", nl: "servicevoorwaarden", es: "términos del servicio" },

  newclient_submit_btn: { en: "Send Intake Form", nl: "Verstuur Intakeformulier", es: "Enviar Formulario" },
  newclient_success_heading: { en: "Thank You", nl: "Bedankt", es: "Gracias" },
  newclient_success_body: { en: "Your intake form has been received. I will be in touch soon to confirm details.", nl: "Je intakeformulier is ontvangen. Ik neem binnenkort contact met je op om de details te bevestigen.", es: "Tu formulario ha sido recibido. Me pondré en contacto contigo pronto para confirmar los detalles." },

  returning_hero_eyebrow: { en: "Returning Client", nl: "Terugkerende Klant", es: "Cliente Recurrente" },
  returning_hero_title: { en: "Returning Client Form", nl: "Formulier Terugkerende Klant", es: "Formulario de Cliente Recurrente" },
  returning_hero_lede: { en: "Already part of the De Dierenclub family? Tell me what you need for your next booking.", nl: "Al onderdeel van de De Dierenclub familie? Laat me weten wat je nodig hebt voor je volgende boeking.", es: "¿Ya formas parte de la familia De Dierenclub? Cuéntame qué necesitas para tu próxima reserva." },
  returning_label_pet_names: { en: "Pet Names", nl: "Namen Huisdieren", es: "Nombres de las Mascotas" },
  returning_new_pet_check: { en: "I have a new pet to add", nl: "Ik heb een nieuw huisdier om toe te voegen", es: "Tengo una nueva mascota para añadir" },
  returning_label_new_pet_details: { en: "Tell Us About Your New Pet", nl: "Vertel Ons Over Je Nieuwe Huisdier", es: "Cuéntanos Sobre Tu Nueva Mascota" },
  returning_placeholder_new_pet_details: { en: "Name, species, breed, age, medications, and behavior notes", nl: "Naam, diersoort, ras, leeftijd, medicatie en opmerkingen over gedrag", es: "Nombre, especie, raza, edad, medicamentos y notas de comportamiento" },
  returning_placeholder_pet_names: { en: "Names of the pets I will be caring for", nl: "Namen van de huisdieren waar ik voor zal zorgen", es: "Nombres de las mascotas que cuidaré" },
  returning_label_changes: { en: "Has Anything Changed Since Last Time", nl: "Is Er Iets Veranderd Sinds de Laatste Keer", es: "Ha Cambiado Algo Desde la Última Vez" },
  returning_placeholder_changes: { en: "Let me know about any changes to medications, vet, behavior, or address", nl: "Laat me weten of er iets is veranderd in medicatie, dierenarts, gedrag of adres", es: "Avísame si hay cambios en medicamentos, veterinario, comportamiento o dirección" },
  returning_submit_btn: { en: "Send Request", nl: "Verstuur Aanvraag", es: "Enviar Solicitud" },
  returning_success_heading: { en: "Thank You", nl: "Bedankt", es: "Gracias" },
  returning_success_body: { en: "Your request has been received. I will be in touch soon to confirm details.", nl: "Je aanvraag is ontvangen. Ik neem binnenkort contact met je op om de details te bevestigen.", es: "Tu solicitud ha sido recibida. Me pondré en contacto contigo pronto para confirmar los detalles." },

  terms_hero_eyebrow: { en: "Service Terms", nl: "Servicevoorwaarden", es: "Términos del Servicio" },
  terms_hero_title: { en: "Service Terms", nl: "Servicevoorwaarden", es: "Términos del Servicio" },
  terms_hero_lede: { en: "Placeholder terms. I will replace this text with the final version.", nl: "Voorlopige voorwaarden. Ik vervang deze tekst later door de definitieve versie.", es: "Términos provisionales. Reemplazaré este texto con la versión final." },
  terms_placeholder_notice: { en: "This page is placeholder text and will be replaced with final service terms.", nl: "Deze pagina bevat voorlopige tekst en wordt vervangen door definitieve servicevoorwaarden.", es: "Esta página contiene texto provisional y será reemplazada por los términos de servicio finales." },
  terms_services_heading: { en: "Services", nl: "Diensten", es: "Servicios" },
  terms_services_body: { en: "Placeholder text describing the services I provide, including dog walking, pet sitting, drop in visits, and grooming add ons.", nl: "Voorlopige tekst over de diensten die ik aanbied, waaronder hondenuitlaatservice, huisoppas, bezoekjes aan huis en extra verzorgingsdiensten.", es: "Texto provisional que describe los servicios que ofrezco, incluyendo paseo de perros, cuidado de mascotas, visitas a domicilio y servicios adicionales de aseo." },
  terms_cancellations_heading: { en: "Cancellations", nl: "Annuleringen", es: "Cancelaciones" },
  terms_cancellations_body: { en: "Placeholder text describing cancellation windows, notice periods, and any fees that may apply.", nl: "Voorlopige tekst over annuleringstermijnen, opzegtermijnen en eventuele kosten die van toepassing kunnen zijn.", es: "Texto provisional que describe los plazos de cancelación, los periodos de aviso y cualquier tarifa que pueda aplicarse." },
  terms_emergencies_heading: { en: "Emergencies", nl: "Noodgevallen", es: "Emergencias" },
  terms_emergencies_body: { en: "Placeholder text describing how emergencies are handled, including contacting a veterinarian and reaching you as the owner.", nl: "Voorlopige tekst over hoe noodgevallen worden afgehandeld, inclusief het contacteren van een dierenarts en het bereiken van jou als eigenaar.", es: "Texto provisional que describe cómo se manejan las emergencias, incluyendo contactar a un veterinario y comunicarme contigo como propietario." },
  terms_liability_heading: { en: "Liability", nl: "Aansprakelijkheid", es: "Responsabilidad" },
  terms_liability_body: { en: "Placeholder text describing liability limits and responsibilities between De Dierenclub and the pet owner.", nl: "Voorlopige tekst over aansprakelijkheidslimieten en verantwoordelijkheden tussen De Dierenclub en de eigenaar van het huisdier.", es: "Texto provisional que describe los límites de responsabilidad entre De Dierenclub y el dueño de la mascota." },
  terms_payment_heading: { en: "Payment", nl: "Betaling", es: "Pago" },
  terms_payment_body: { en: "Placeholder text describing accepted payment methods, invoicing, and payment timing.", nl: "Voorlopige tekst over geaccepteerde betaalmethoden, facturering en betalingstermijnen.", es: "Texto provisional que describe los métodos de pago aceptados, la facturación y los plazos de pago." }
};

function applyLanguage(lang) {
  document.documentElement.lang = lang;

  const titleEl = document.getElementById('pageTitle');
  if (titleEl) titleEl.textContent = pageMeta[lang].title;
  const descEl = document.getElementById('metaDescription');
  if (descEl) descEl.setAttribute('content', pageMeta[lang].description);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (translations[key]) {
      el.textContent = translations[key][lang];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[key]) {
      el.setAttribute('placeholder', translations[key][lang]);
    }
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria-label');
    if (translations[key]) {
      el.setAttribute('aria-label', translations[key][lang]);
    }
  });

  ['langEnBtn', 'langNlBtn', 'langEsBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive);
  });

  localStorage.setItem('ddc_lang', lang);
}

['langEnBtn', 'langNlBtn', 'langEsBtn'].forEach((id) => {
  const btn = document.getElementById(id);
  if (btn) btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

const savedLang = localStorage.getItem('ddc_lang');
applyLanguage(['nl', 'es'].includes(savedLang) ? savedLang : 'en');

function currentLang() {
  return ['nl', 'es'].includes(document.documentElement.lang) ? document.documentElement.lang : 'en';
}

/* ---------- Contact form ---------- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const form = event.target;
    const note = document.getElementById('formNote');
    const submitBtn = form.querySelector('button[type="submit"]');

    submitBtn.disabled = true;
    note.textContent = translations.form_sending[currentLang()];

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then((response) => {
        if (response.ok) {
          note.textContent = translations.form_note[currentLang()];
          form.reset();
        } else {
          note.textContent = translations.form_error[currentLang()];
        }
      })
      .catch(() => {
        note.textContent = translations.form_error[currentLang()];
      })
      .finally(() => {
        submitBtn.disabled = false;
      });
  });
}

/* ---------- Intake forms (new client / returning client) ---------- */
function initIntakeForm(formId, wrapId, successId) {
  const form = document.getElementById(formId);
  if (!form) return;

  const wrap = document.getElementById(wrapId);
  const success = document.getElementById(successId);
  const note = form.querySelector('.form-note');
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const honeypot = form.querySelector('input[name="website"]');
    if (honeypot && honeypot.value) {
      wrap.hidden = true;
      success.hidden = false;
      return;
    }

    submitBtn.disabled = true;
    if (note) note.textContent = translations.intake_sending[currentLang()];

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then((response) => {
        if (response.ok) {
          wrap.hidden = true;
          success.hidden = false;
        } else if (note) {
          note.textContent = translations.intake_error[currentLang()];
        }
      })
      .catch(() => {
        if (note) note.textContent = translations.intake_error[currentLang()];
      })
      .finally(() => {
        submitBtn.disabled = false;
      });
  });
}

initIntakeForm('newClientForm', 'newClientFormWrap', 'newClientSuccess');
initIntakeForm('returningClientForm', 'returningClientFormWrap', 'returningClientSuccess');

/* ---------- Returning client: new pet toggle ---------- */
const newPetCheck = document.getElementById('r_new_pet_check');
const newPetDetailsRow = document.getElementById('r_new_pet_details_row');
if (newPetCheck && newPetDetailsRow) {
  newPetCheck.addEventListener('change', () => {
    newPetDetailsRow.hidden = !newPetCheck.checked;
  });
}

/* ---------- New client: repeatable pet blocks ---------- */
const petBlocksContainer = document.getElementById('petBlocksContainer');
const addPetBtn = document.getElementById('addPetBtn');
const MAX_PETS = 4;

function buildPetBlock(n) {
  const block = document.createElement('div');
  block.className = 'pet-block';
  block.dataset.petIndex = String(n);
  block.innerHTML = `
    <div class="pet-block-header">
      <h3 class="pet-block-title"><span data-i18n="newclient_pet_label">Pet</span> <span class="pet-block-number">${n}</span></h3>
      <button type="button" class="pet-remove-btn" data-i18n="newclient_remove_pet">Remove this pet</button>
    </div>
    <div class="form-grid">
      <div class="form-row">
        <label for="pet_${n}_name"><span data-i18n="newclient_label_pet_name">Pet Name</span> <span class="optional-tag" data-i18n="optional_tag">(Optional)</span></label>
        <input type="text" id="pet_${n}_name" name="pet_${n}_name" placeholder="Your pet's name" data-i18n-placeholder="newclient_placeholder_pet_name">
      </div>
      <div class="form-row">
        <label for="pet_${n}_species"><span data-i18n="newclient_label_species">Species</span> <span class="optional-tag" data-i18n="optional_tag">(Optional)</span></label>
        <select id="pet_${n}_species" name="pet_${n}_species">
          <option value="" data-i18n="intake_option_select">Please choose</option>
          <option value="Dog" data-i18n="newclient_option_dog">Dog</option>
          <option value="Cat" data-i18n="newclient_option_cat">Cat</option>
          <option value="Other" data-i18n="newclient_option_other">Other</option>
        </select>
      </div>
      <div class="form-row">
        <label for="pet_${n}_breed"><span data-i18n="newclient_label_breed">Breed</span> <span class="optional-tag" data-i18n="optional_tag">(Optional)</span></label>
        <input type="text" id="pet_${n}_breed" name="pet_${n}_breed" placeholder="Your pet's breed" data-i18n-placeholder="newclient_placeholder_breed">
      </div>
      <div class="form-row">
        <label for="pet_${n}_age"><span data-i18n="newclient_label_age">Age</span> <span class="optional-tag" data-i18n="optional_tag">(Optional)</span></label>
        <input type="text" id="pet_${n}_age" name="pet_${n}_age" placeholder="For example 3 years" data-i18n-placeholder="newclient_placeholder_age">
      </div>
      <div class="form-row form-row-full">
        <label for="pet_${n}_spayed_neutered"><span data-i18n="newclient_label_spayed">Spayed or Neutered</span> <span class="optional-tag" data-i18n="optional_tag">(Optional)</span></label>
        <select id="pet_${n}_spayed_neutered" name="pet_${n}_spayed_neutered">
          <option value="" data-i18n="intake_option_select">Please choose</option>
          <option value="Yes" data-i18n="newclient_option_yes">Yes</option>
          <option value="No" data-i18n="newclient_option_no">No</option>
          <option value="Not Sure" data-i18n="newclient_option_notsure">Not Sure</option>
        </select>
      </div>
      <div class="form-row form-row-full">
        <label for="pet_${n}_medications_allergies"><span data-i18n="newclient_label_medications">Medications and Allergies</span> <span class="optional-tag" data-i18n="optional_tag">(Optional)</span></label>
        <textarea id="pet_${n}_medications_allergies" name="pet_${n}_medications_allergies" rows="3" placeholder="List any medications or allergies" data-i18n-placeholder="newclient_placeholder_medications"></textarea>
      </div>
      <div class="form-row form-row-full">
        <label for="pet_${n}_routine"><span data-i18n="newclient_label_routine">Feeding and Walking Routine</span> <span class="optional-tag" data-i18n="optional_tag">(Optional)</span></label>
        <textarea id="pet_${n}_routine" name="pet_${n}_routine" rows="3" placeholder="Describe a typical day for your pet" data-i18n-placeholder="newclient_placeholder_routine"></textarea>
      </div>
      <div class="form-row form-row-full">
        <label for="pet_${n}_behavior_notes"><span data-i18n="newclient_label_behavior">Behavior Notes</span> <span class="optional-tag" data-i18n="optional_tag">(Optional)</span></label>
        <textarea id="pet_${n}_behavior_notes" name="pet_${n}_behavior_notes" rows="3" placeholder="Reactivity, fears, or anything I should know" data-i18n-placeholder="newclient_placeholder_behavior"></textarea>
      </div>
    </div>
  `;
  return block;
}

function currentPetBlocks() {
  return petBlocksContainer ? Array.from(petBlocksContainer.querySelectorAll('.pet-block')) : [];
}

function nextAvailablePetIndex() {
  const used = new Set(currentPetBlocks().map((block) => Number(block.dataset.petIndex)));
  for (let i = 2; i <= MAX_PETS; i++) {
    if (!used.has(i)) return i;
  }
  return null;
}

function updateAddPetBtnState() {
  if (!addPetBtn) return;
  addPetBtn.hidden = currentPetBlocks().length >= MAX_PETS;
}

if (petBlocksContainer && addPetBtn) {
  addPetBtn.addEventListener('click', () => {
    const index = nextAvailablePetIndex();
    if (index === null) return;
    const block = buildPetBlock(index);
    petBlocksContainer.appendChild(block);
    applyLanguage(currentLang());
    updateAddPetBtnState();
    block.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  petBlocksContainer.addEventListener('click', (event) => {
    const removeBtn = event.target.closest('.pet-remove-btn');
    if (!removeBtn) return;
    const block = removeBtn.closest('.pet-block');
    if (block) block.remove();
    updateAddPetBtnState();
  });
}

/* ---------- Floating bar scroll state ---------- */
const floatingBar = document.querySelector('.floating-bar');
if (floatingBar && document.querySelector('.hero')) {
  // Only pages with a full-bleed dark hero start transparent and solidify on scroll.
  // Pages without one (e.g. pricing.html) keep the light "is-scrolled" styling always,
  // since their content near the top isn't dark enough for light text/icons.
  const updateBarState = () => {
    floatingBar.classList.toggle('is-scrolled', window.scrollY > 80);
  };
  updateBarState();
  window.addEventListener('scroll', updateBarState, { passive: true });
}

/* ---------- Hamburger menu ---------- */
const menuToggle = document.getElementById('menuToggle');
const menuClose = document.getElementById('menuClose');
const navOverlay = document.getElementById('navOverlay');

function openMenu() {
  navOverlay.classList.add('is-open');
  document.body.classList.add('menu-open');
  navOverlay.setAttribute('aria-hidden', 'false');
  menuToggle.setAttribute('aria-expanded', 'true');
}

function closeMenu() {
  navOverlay.classList.remove('is-open');
  document.body.classList.remove('menu-open');
  navOverlay.setAttribute('aria-hidden', 'true');
  menuToggle.setAttribute('aria-expanded', 'false');
}

if (menuToggle && navOverlay) {
  menuToggle.addEventListener('click', () => {
    if (navOverlay.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (menuClose) {
    menuClose.addEventListener('click', closeMenu);
  }

  navOverlay.addEventListener('click', (event) => {
    if (event.target === navOverlay) {
      closeMenu();
    }
  });

  navOverlay.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navOverlay.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

/* ---------- Availability popup ---------- */
const availabilityModal = document.getElementById('availabilityModal');
if (availabilityModal) {
  const availabilityClose = document.getElementById('availabilityModalClose');
  const availabilityDismiss = document.getElementById('availabilityModalDismiss');
  const AVAILABILITY_KEY = 'ddc_availability_popup_seen_dec2026';

  function closeAvailabilityModal() {
    availabilityModal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    availabilityModal.setAttribute('aria-hidden', 'true');
    try { sessionStorage.setItem(AVAILABILITY_KEY, '1'); } catch (e) {}
  }

  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem(AVAILABILITY_KEY) === '1'; } catch (e) {}

  if (!alreadySeen) {
    availabilityModal.classList.add('is-open');
    document.body.classList.add('modal-open');
    availabilityModal.setAttribute('aria-hidden', 'false');
  }

  if (availabilityClose) availabilityClose.addEventListener('click', closeAvailabilityModal);
  if (availabilityDismiss) availabilityDismiss.addEventListener('click', closeAvailabilityModal);

  availabilityModal.addEventListener('click', (event) => {
    if (event.target === availabilityModal) closeAvailabilityModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && availabilityModal.classList.contains('is-open')) {
      closeAvailabilityModal();
    }
  });
}

/* ---------- Scroll indicator ---------- */
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
  scrollIndicator.addEventListener('click', () => {
    const target = document.getElementById('services');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
}

/* ---------- Scroll reveal (with safety-net fallback) ---------- */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll('.reveal-target');
revealTargets.forEach((el) => el.classList.add('reveal'));

function revealAll() {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealAll();
} else {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('is-visible'), (i % 4) * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealTargets.forEach((el) => revealObserver.observe(el));

  // Safety net: guarantee content is never stuck invisible if the observer
  // ever fails to fire in time (backgrounded tab, very fast scroll, etc).
  setTimeout(revealAll, 3000);
}
