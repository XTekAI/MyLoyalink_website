import type {Industry} from './types';

export const industries: Industry[] = [
  {
    id: 'barber',
    name: {en: 'Barbershops', es: 'Barberías'},
    keyword: {en: 'loyalty program for barbershops', es: 'programa de fidelización para barberías'},
    h1: {en: 'The loyalty program for barbershops that fills your chairs', es: 'El programa de fidelización para barberías que llena tus sillas'},
    title: {en: 'Loyalty Program for Barbershops | MyLoyalink', es: 'Programa de fidelización para barberías | MyLoyalink'},
    description: {
      en: 'Digital stamp cards in Apple Wallet and Google Wallet for barbershops. Reward every cut and remind clients when it is time to come back.',
      es: 'Tarjetas de sellos digitales en Apple Wallet y Google Wallet para barberías. Premia cada corte y recuérdales cuándo volver.',
    },
    intro: {
      en: 'Your regulars come every three or four weeks. MyLoyalink turns each cut into a stamp, gives the tenth one free and nudges clients who have not booked in a while.',
      es: 'Tus clientes fijos vienen cada tres o cuatro semanas. MyLoyalink convierte cada corte en un sello, regala el décimo y le escribe a quien lleva tiempo sin venir.',
    },
    pains: {
      en: ['Walk-ins try you once and go to the shop next door.', 'Paper punch cards get lost or faked.', 'You cannot tell who stopped coming until the chair is empty.'],
      es: ['Quien entra sin cita prueba una vez y se va a la barbería de al lado.', 'Las tarjetas de papel se pierden o se falsifican.', 'No sabes quién dejó de venir hasta que la silla está vacía.'],
    },
    setup: {en: {stamps: 10, reward: 'Free haircut'}, es: {stamps: 10, reward: 'Corte gratis'}},
    notifications: {
      en: [
        {kind: 'nearReward', text: 'You are 1 cut away from a free one, Mateo.'},
        {kind: 'inactive', text: 'It has been 5 weeks. Book this week and get a free beard trim.'},
        {kind: 'birthday', text: 'Happy birthday! Your next cut is on us.'},
        {kind: 'scheduled', text: 'Slow Tuesday: walk-ins welcome all day, 20% off.'},
      ],
      es: [
        {kind: 'nearReward', text: 'Te falta 1 corte para uno gratis, Mateo.'},
        {kind: 'inactive', text: 'Ya pasaron 5 semanas. Ven esta semana y el arreglo de barba va gratis.'},
        {kind: 'birthday', text: '¡Feliz cumpleaños! Tu próximo corte va por la casa.'},
        {kind: 'scheduled', text: 'Martes flojo: atendemos sin cita todo el día, 20% de descuento.'},
      ],
    },
    faqs: {
      en: [
        {q: 'How do clients join my barbershop loyalty program?', a: 'They scan your QR at the counter or open your join link, fill a short form and add the card to Apple Wallet or Google Wallet. No app to download.'},
        {q: 'Can my barbers add stamps?', a: 'Yes. Give each barber their own user so they can stamp and redeem from the counter. The number of users depends on your plan.'},
        {q: 'Can I reward services other than haircuts?', a: 'Yes. You decide how many stamps close a cycle and which rewards sit at each milestone, like a beard trim or a product.'},
      ],
      es: [
        {q: '¿Cómo se unen mis clientes al programa de fidelización de la barbería?', a: 'Escanean tu QR en el mostrador o abren tu enlace, llenan un formulario corto y agregan la tarjeta a Apple Wallet o Google Wallet. Sin descargar ninguna app.'},
        {q: '¿Mis barberos pueden poner sellos?', a: 'Sí. Cada barbero puede tener su usuario para sellar y canjear desde el mostrador. La cantidad de usuarios depende de tu plan.'},
        {q: '¿Puedo premiar otros servicios además del corte?', a: 'Sí. Tú decides cuántos sellos cierran un ciclo y qué premio hay en cada meta, como un arreglo de barba o un producto.'},
      ],
    },
    demo: {business: 'Fade & Co.', colors: ['#121B28', '#394D6A'], stampsOn: 7, owner: 'jose-barberia', storefront: 'barberia'},
  },
  {
    id: 'salon',
    name: {en: 'Beauty salons', es: 'Salones de belleza'},
    keyword: {en: 'loyalty program for beauty salons', es: 'programa de fidelización para salones de belleza'},
    h1: {en: 'A loyalty program for beauty salons that keeps clients booking', es: 'Un programa de fidelización para salones de belleza que mantiene tu agenda llena'},
    title: {en: 'Loyalty Program for Beauty Salons | MyLoyalink', es: 'Fidelización para salones de belleza | MyLoyalink'},
    description: {
      en: 'Reward color, cuts and treatments with a branded card in Apple Wallet and Google Wallet. Birthday gifts and reminders sent for you.',
      es: 'Premia color, cortes y tratamientos con una tarjeta con tu marca en Apple Wallet y Google Wallet. Regalos de cumpleaños y recordatorios automáticos.',
    },
    intro: {
      en: 'Your clients already love your work. Give them a reason to book the next visit with you, not with whoever has an opening first.',
      es: 'Tus clientas ya aman tu trabajo. Dales una razón para reservar la próxima cita contigo y no con quien tenga un hueco primero.',
    },
    pains: {
      en: ['Clients drift to other salons between color appointments.', 'Birthdays and anniversaries go by without a word.', 'Promotions get lost in email inboxes.'],
      es: ['Las clientas se van a otros salones entre una cita de color y otra.', 'Los cumpleaños y aniversarios pasan sin un detalle.', 'Las promociones se pierden en el correo.'],
    },
    setup: {en: {stamps: 8, reward: 'Free blowout'}, es: {stamps: 8, reward: 'Peinado gratis'}},
    notifications: {
      en: [
        {kind: 'birthday', text: 'Happy birthday, Sofía! Your blowout is on us this month.'},
        {kind: 'anniversary', text: 'One year with us! Enjoy 20% off your next treatment.'},
        {kind: 'inactive', text: 'We miss you. Book this week and get a free deep conditioning.'},
        {kind: 'scheduled', text: 'New keratin treatment available. Book your spot.'},
      ],
      es: [
        {kind: 'birthday', text: '¡Feliz cumpleaños, Sofía! Este mes tu peinado va por la casa.'},
        {kind: 'anniversary', text: '¡Un año con nosotras! 20% en tu próximo tratamiento.'},
        {kind: 'inactive', text: 'Te extrañamos. Reserva esta semana y llévate una hidratación gratis.'},
        {kind: 'scheduled', text: 'Ya tenemos tratamiento de keratina. Reserva tu lugar.'},
      ],
    },
    faqs: {
      en: [
        {q: 'Can I reward different services in my salon?', a: 'Yes. Set how many stamps close a cycle and put rewards at each milestone, from a blowout to a discount on color.'},
        {q: 'Do my clients need an app?', a: 'No. The card is saved in Apple Wallet or Google Wallet, which come with their phone.'},
        {q: 'How do birthday rewards work?', a: 'Clients add their birthday when they join. MyLoyalink sends the gift you choose automatically. Availability depends on your plan.'},
      ],
      es: [
        {q: '¿Puedo premiar distintos servicios del salón?', a: 'Sí. Define cuántos sellos cierran un ciclo y pon premios en cada meta, desde un peinado hasta un descuento en color.'},
        {q: '¿Mis clientas necesitan una app?', a: 'No. La tarjeta se guarda en Apple Wallet o Google Wallet, que ya vienen en su celular.'},
        {q: '¿Cómo funcionan los regalos de cumpleaños?', a: 'Tus clientas agregan su cumpleaños al registrarse. MyLoyalink envía el regalo que elijas en automático. La disponibilidad depende de tu plan.'},
      ],
    },
    demo: {business: 'Bella Vita Salon', colors: ['#5B1530', '#B23A64'], stampsOn: 6, owner: 'valeria-salon', storefront: 'salon'},
  },
  {
    id: 'nails',
    name: {en: 'Nail salons', es: 'Salones de uñas'},
    keyword: {en: 'loyalty program for nail salons', es: 'programa de fidelización para salones de uñas'},
    h1: {en: 'The loyalty program for nail salons, right in their wallet', es: 'El programa de fidelización para salones de uñas, directo en su wallet'},
    title: {en: 'Loyalty Program for Nail Salons | MyLoyalink', es: 'Fidelización para salones de uñas | MyLoyalink'},
    description: {
      en: 'A digital stamp card for nail salons in Apple Wallet and Google Wallet. Reward every fill and remind clients when their next set is due.',
      es: 'Tarjeta de sellos digital para salones de uñas en Apple Wallet y Google Wallet. Premia cada retoque y recuerda cuándo toca el próximo set.',
    },
    intro: {
      en: 'Nails need a fill every two or three weeks. MyLoyalink reminds clients at the right moment and rewards them for coming back to you.',
      es: 'Las uñas necesitan retoque cada dos o tres semanas. MyLoyalink se lo recuerda a tus clientas en el momento justo y las premia por volver contigo.',
    },
    pains: {
      en: ['Clients book wherever has a free chair that day.', 'You have no easy way to remind them when a fill is due.', 'Paper cards are forgotten at home.'],
      es: ['Las clientas reservan donde haya silla libre ese día.', 'No tienes una forma fácil de recordarles cuándo toca el retoque.', 'Las tarjetas de papel se quedan olvidadas en casa.'],
    },
    setup: {en: {stamps: 8, reward: 'Free gel polish'}, es: {stamps: 8, reward: 'Esmaltado en gel gratis'}},
    notifications: {
      en: [
        {kind: 'inactive', text: 'It has been 3 weeks, Valeria. Time for a fresh set?'},
        {kind: 'nearReward', text: '1 visit left for your free gel polish.'},
        {kind: 'birthday', text: 'Happy birthday! Free nail art on your next visit.'},
        {kind: 'scheduled', text: 'Holiday designs are here. Book before the weekend.'},
      ],
      es: [
        {kind: 'inactive', text: 'Ya pasaron 3 semanas, Valeria. ¿Uñas nuevas?'},
        {kind: 'nearReward', text: 'Te falta 1 visita para tu esmaltado en gel gratis.'},
        {kind: 'birthday', text: '¡Feliz cumpleaños! Diseño gratis en tu próxima visita.'},
        {kind: 'scheduled', text: 'Llegaron los diseños de temporada. Reserva antes del fin de semana.'},
      ],
    },
    faqs: {
      en: [
        {q: 'Can I remind clients when their fill is due?', a: 'Yes. Inactivity notifications go out when a client has not visited in the time you choose, with the offer you set.'},
        {q: 'Does it work with my booking system?', a: 'MyLoyalink runs next to your current booking and payment tools. Your team adds the stamp at the counter.'},
        {q: 'Can I send a promotion on a slow day?', a: 'Yes. Write your own announcement and schedule it for the day and time you want. The number of announcements depends on your plan.'},
      ],
      es: [
        {q: '¿Puedo recordarles a mis clientas cuándo toca el retoque?', a: 'Sí. Las notificaciones por inactividad salen cuando una clienta no ha venido en el tiempo que elijas, con la oferta que definas.'},
        {q: '¿Funciona con mi sistema de citas?', a: 'MyLoyalink funciona junto a tus herramientas actuales de citas y cobro. Tu equipo pone el sello en el mostrador.'},
        {q: '¿Puedo mandar una promoción en un día flojo?', a: 'Sí. Escribe tu propio anuncio y prográmalo para el día y la hora que quieras. La cantidad de anuncios depende de tu plan.'},
      ],
    },
    demo: {business: 'Luna Nails', colors: ['#2B1A56', '#6A48C8'], stampsOn: 7, owner: 'kim-unas', storefront: 'unas'},
  },
  {
    id: 'restaurant',
    name: {en: 'Restaurants', es: 'Restaurantes'},
    keyword: {en: 'restaurant loyalty program', es: 'programa de fidelización para restaurantes'},
    h1: {en: 'A restaurant loyalty program guests carry on their phone', es: 'Un programa de fidelización para restaurantes que tus clientes llevan en el celular'},
    title: {en: 'Restaurant Loyalty Program in Apple & Google Wallet', es: 'Programa de fidelización para restaurantes | MyLoyalink'},
    description: {
      en: 'Bring guests back with a digital loyalty card in Apple Wallet and Google Wallet. Stamps, birthday rewards and offers for slow nights.',
      es: 'Haz que tus clientes vuelvan con una tarjeta de fidelidad digital en Apple Wallet y Google Wallet. Sellos, cumpleaños y ofertas para noches flojas.',
    },
    intro: {
      en: 'Most first-time guests never return, not because the food was bad but because nothing reminded them. MyLoyalink is that reminder.',
      es: 'La mayoría de quienes vienen por primera vez no regresa, no porque la comida fuera mala, sino porque nada se los recordó. MyLoyalink es ese recordatorio.',
    },
    pains: {
      en: ['Slow weeknights with empty tables.', 'You do not know who your regulars are.', 'Email promotions are rarely opened.'],
      es: ['Noches entre semana con mesas vacías.', 'No sabes quiénes son tus clientes frecuentes.', 'Casi nadie abre las promociones por correo.'],
    },
    setup: {en: {stamps: 8, reward: 'Free dessert'}, es: {stamps: 8, reward: 'Postre gratis'}},
    notifications: {
      en: [
        {kind: 'scheduled', text: 'Slow Tuesday? Two-for-one pasta tonight, show your card.'},
        {kind: 'geopush', text: 'You are nearby. Lunch special until 3 pm.'},
        {kind: 'birthday', text: 'Happy birthday! Dessert is on us this week.'},
        {kind: 'nearReward', text: '1 visit away from your free dessert.'},
      ],
      es: [
        {kind: 'scheduled', text: '¿Martes flojo? Pasta 2x1 esta noche, muestra tu tarjeta.'},
        {kind: 'geopush', text: 'Estás cerca. Menú del día hasta las 3 pm.'},
        {kind: 'birthday', text: '¡Feliz cumpleaños! Esta semana el postre va por la casa.'},
        {kind: 'nearReward', text: 'Te falta 1 visita para tu postre gratis.'},
      ],
    },
    faqs: {
      en: [
        {q: 'How do guests join my restaurant loyalty program?', a: 'Put your QR on the table or at the register. Guests scan, fill a short form and save the card to their wallet.'},
        {q: 'Can I use it in more than one location?', a: 'Yes. One program can run in every location, and plans include more programs and GeoPush spots as you grow.'},
        {q: 'Does it replace my POS?', a: 'No. MyLoyalink runs next to your point of sale. Staff add stamps and redeem rewards from the dashboard.'},
      ],
      es: [
        {q: '¿Cómo se unen mis clientes al programa de fidelización del restaurante?', a: 'Pon tu QR en la mesa o en la caja. Tus clientes escanean, llenan un formulario corto y guardan la tarjeta en su wallet.'},
        {q: '¿Puedo usarlo en varias sucursales?', a: 'Sí. Un mismo programa funciona en todas tus sucursales, y los planes incluyen más programas y puntos GeoPush a medida que creces.'},
        {q: '¿Reemplaza mi punto de venta?', a: 'No. MyLoyalink funciona junto a tu sistema de cobro. Tu equipo pone sellos y canjea premios desde el panel.'},
      ],
    },
    demo: {business: 'Casa Olivo', colors: ['#0E3B2C', '#2E8A62'], stampsOn: 5, owner: 'sofia-restaurante', storefront: 'restaurante'},
  },
  {
    id: 'coffee',
    name: {en: 'Coffee shops', es: 'Cafeterías'},
    keyword: {en: 'coffee shop loyalty program', es: 'programa de fidelización para cafeterías'},
    h1: {en: 'The coffee shop loyalty program without paper punch cards', es: 'El programa de fidelización para cafeterías sin tarjetas de papel'},
    title: {en: 'Coffee Shop Loyalty Program | MyLoyalink', es: 'Programa de fidelización para cafeterías | MyLoyalink'},
    description: {
      en: 'Buy nine, the tenth is free, now in Apple Wallet and Google Wallet. A digital stamp card for coffee shops with automatic reminders.',
      es: 'Compra nueve y el décimo es gratis, ahora en Apple Wallet y Google Wallet. Tarjeta de sellos digital para cafeterías con recordatorios automáticos.',
    },
    intro: {
      en: 'The punch card is a coffee shop classic. MyLoyalink keeps the idea and puts it where your customers never lose it: their phone.',
      es: 'La tarjeta de sellos es un clásico de las cafeterías. MyLoyalink mantiene la idea y la pone donde tus clientes nunca la pierden: su celular.',
    },
    pains: {
      en: ['Paper cards end up in the washing machine.', 'Regulars visit the chain across the street.', 'Mornings are packed and afternoons are empty.'],
      es: ['Las tarjetas de papel terminan en la lavadora.', 'Tus clientes fijos se van a la cadena de enfrente.', 'Las mañanas están llenas y las tardes vacías.'],
    },
    setup: {en: {stamps: 10, reward: 'Free latte'}, es: {stamps: 10, reward: 'Latte gratis'}},
    notifications: {
      en: [
        {kind: 'nearReward', text: '1 stamp left for your free latte.'},
        {kind: 'geopush', text: 'Walking by? Your usual is ready in 3 minutes.'},
        {kind: 'scheduled', text: 'Afternoon happy hour: any pastry for $1 with your coffee.'},
        {kind: 'inactive', text: 'We miss you, Ana. Your next coffee is two for one.'},
      ],
      es: [
        {kind: 'nearReward', text: 'Te falta 1 sello para tu latte gratis.'},
        {kind: 'geopush', text: '¿Pasas cerca? Tu café de siempre está listo en 3 minutos.'},
        {kind: 'scheduled', text: 'Happy hour de la tarde: cualquier pan dulce a $1 con tu café.'},
        {kind: 'inactive', text: 'Te extrañamos, Ana. Tu próximo café es 2x1.'},
      ],
    },
    faqs: {
      en: [
        {q: 'Can I keep my buy nine, get one free card?', a: 'Yes. Set ten stamps per cycle and a free drink as the reward. You can add more milestones too.'},
        {q: 'How fast can I launch?', a: 'Most shops design the card, print the QR and start stamping the same day.'},
        {q: 'Can I send an offer for slow afternoons?', a: 'Yes. Schedule your own announcement for the day and hour you want it to arrive.'},
      ],
      es: [
        {q: '¿Puedo mantener mi tarjeta de compra nueve y el décimo gratis?', a: 'Sí. Define diez sellos por ciclo y una bebida gratis de premio. También puedes agregar más metas.'},
        {q: '¿Qué tan rápido puedo empezar?', a: 'La mayoría de las cafeterías diseña la tarjeta, imprime el QR y empieza a sellar el mismo día.'},
        {q: '¿Puedo mandar una oferta para las tardes flojas?', a: 'Sí. Programa tu propio anuncio para el día y la hora en que quieras que llegue.'},
      ],
    },
    demo: {business: 'Café Luna', colors: ['#3A2205', '#B06C0B'], stampsOn: 9, owner: 'ana-cafe', storefront: 'cafe'},
  },
  {
    id: 'detailing',
    name: {en: 'Mobile detailing', es: 'Detailing móvil'},
    keyword: {en: 'loyalty program for mobile detailing', es: 'programa de fidelización para detailing'},
    h1: {en: 'A loyalty program for mobile detailing that rides with you', es: 'Un programa de fidelización para detailing que viaja contigo'},
    title: {en: 'Loyalty Program for Mobile Detailing | MyLoyalink', es: 'Fidelización para detailing móvil | MyLoyalink'},
    description: {
      en: 'Your shop is a van. Give customers a branded loyalty card in Apple Wallet and Google Wallet and remind them when their car needs you.',
      es: 'Tu negocio es una camioneta. Dale a tus clientes una tarjeta de fidelidad en Apple Wallet y Google Wallet y recuérdales cuándo te necesita su auto.',
    },
    intro: {
      en: 'Detailing customers come back every month or two, if they remember you. MyLoyalink keeps your name in their wallet and sends the reminder for you.',
      es: 'Los clientes de detailing vuelven cada uno o dos meses, si se acuerdan de ti. MyLoyalink mantiene tu nombre en su wallet y manda el recordatorio por ti.',
    },
    pains: {
      en: ['No storefront, so customers forget your name.', 'Repeat jobs depend on you texting each customer.', 'Paper cards do not survive a car interior.'],
      es: ['Sin local, los clientes olvidan tu nombre.', 'Los trabajos repetidos dependen de que escribas a cada cliente.', 'Las tarjetas de papel no sobreviven dentro de un auto.'],
    },
    setup: {en: {stamps: 5, reward: 'Free interior clean'}, es: {stamps: 5, reward: 'Limpieza interior gratis'}},
    notifications: {
      en: [
        {kind: 'inactive', text: 'It has been 6 weeks, Carlos. Book your next detail?'},
        {kind: 'anniversary', text: 'One year with Shine! 20% off your next full detail.'},
        {kind: 'scheduled', text: 'Rain is over. Weekend slots open for exterior washes.'},
        {kind: 'nearReward', text: '1 service left for your free interior clean.'},
      ],
      es: [
        {kind: 'inactive', text: 'Ya pasaron 6 semanas, Carlos. ¿Agendamos tu próximo detallado?'},
        {kind: 'anniversary', text: '¡Un año con Shine! 20% en tu próximo detallado completo.'},
        {kind: 'scheduled', text: 'Ya pasó la lluvia. Hay lugares este fin de semana para lavado exterior.'},
        {kind: 'nearReward', text: 'Te falta 1 servicio para tu limpieza interior gratis.'},
      ],
    },
    faqs: {
      en: [
        {q: 'Does it work without a physical location?', a: 'Yes. Customers join from your link or a QR on your van, and you stamp from your phone at each job.'},
        {q: 'Can I remind customers to book again?', a: 'Yes. Inactivity notifications go out after the time you choose with the offer you set.'},
        {q: 'What does it cost?', a: 'Plans start at $29 per month in USD, with a 14-day free trial.'},
      ],
      es: [
        {q: '¿Funciona sin un local físico?', a: 'Sí. Tus clientes se unen desde tu enlace o un QR en tu camioneta, y tú sellas desde tu celular en cada trabajo.'},
        {q: '¿Puedo recordarles que vuelvan a agendar?', a: 'Sí. Las notificaciones por inactividad salen después del tiempo que elijas, con la oferta que definas.'},
        {q: '¿Cuánto cuesta?', a: 'Los planes empiezan en 29 USD al mes, con 14 días de prueba gratis.'},
      ],
    },
    demo: {business: 'Shine Mobile Detailing', colors: ['#0B2F52', '#2A79B8'], stampsOn: 4, owner: 'carlos-detailing', storefront: 'detailing'},
  },
  {
    id: 'retail',
    name: {en: 'Retail stores', es: 'Tiendas'},
    keyword: {en: 'retail loyalty program', es: 'programa de fidelización para tiendas'},
    h1: {en: 'A retail loyalty program small stores can launch today', es: 'Un programa de fidelización para tiendas que puedes lanzar hoy'},
    title: {en: 'Retail Loyalty Program for Small Stores | MyLoyalink', es: 'Programa de fidelización para tiendas | MyLoyalink'},
    description: {
      en: 'Reward repeat buyers with a digital loyalty card in Apple Wallet and Google Wallet. Stamps, gifts and offers that bring them back to your store.',
      es: 'Premia a quien vuelve a comprar con una tarjeta de fidelidad digital en Apple Wallet y Google Wallet. Sellos, regalos y ofertas que los traen de vuelta.',
    },
    intro: {
      en: 'Big chains have loyalty apps. Now your store has something better: a card your customers already carry, with no app to install.',
      es: 'Las grandes cadenas tienen apps de fidelidad. Ahora tu tienda tiene algo mejor: una tarjeta que tus clientes ya llevan, sin instalar ninguna app.',
    },
    pains: {
      en: ['Customers compare prices online and forget your store.', 'Loyalty apps are expensive and nobody downloads them.', 'New arrivals go unnoticed.'],
      es: ['Los clientes comparan precios en línea y olvidan tu tienda.', 'Las apps de fidelidad son caras y nadie las descarga.', 'Las novedades pasan desapercibidas.'],
    },
    setup: {en: {stamps: 6, reward: '10% off'}, es: {stamps: 6, reward: '10% de descuento'}},
    notifications: {
      en: [
        {kind: 'scheduled', text: 'New arrivals this Friday. Cardholders shop first.'},
        {kind: 'inactive', text: 'We miss you, Ana. Here is 10% off this week.'},
        {kind: 'geopush', text: 'You are 2 minutes away. Free gift wrap today.'},
        {kind: 'birthday', text: 'Happy birthday! A small gift is waiting at the counter.'},
      ],
      es: [
        {kind: 'scheduled', text: 'Novedades este viernes. Quienes tienen la tarjeta compran primero.'},
        {kind: 'inactive', text: 'Te extrañamos, Ana. Esta semana tienes 10% de descuento.'},
        {kind: 'geopush', text: 'Estás a 2 minutos. Hoy envolvemos tu regalo gratis.'},
        {kind: 'birthday', text: '¡Feliz cumpleaños! Te espera un detalle en la caja.'},
      ],
    },
    faqs: {
      en: [
        {q: 'Is this cheaper than a custom loyalty app?', a: 'Yes. There is no app to build or maintain. The card lives in Apple Wallet and Google Wallet, and plans start at $29 per month.'},
        {q: 'Can I run different programs?', a: 'Yes. Business and Enterprise plans include several loyalty programs, for example one per product line.'},
        {q: 'Can I announce new arrivals?', a: 'Yes. Write an announcement and schedule it for the day you want. The number of announcements depends on your plan.'},
      ],
      es: [
        {q: '¿Es más barato que una app de fidelidad a medida?', a: 'Sí. No hay app que construir ni mantener. La tarjeta vive en Apple Wallet y Google Wallet, y los planes empiezan en 29 USD al mes.'},
        {q: '¿Puedo tener varios programas?', a: 'Sí. Los planes Business y Enterprise incluyen varios programas de fidelización, por ejemplo uno por línea de producto.'},
        {q: '¿Puedo anunciar novedades?', a: 'Sí. Escribe un anuncio y prográmalo para el día que quieras. La cantidad de anuncios depende de tu plan.'},
      ],
    },
    demo: {business: 'Norte Supply', colors: ['#1B1B1F', '#4A4A55'], stampsOn: 6, owner: 'nora-tienda', storefront: 'tienda'},
  },
];

export const industryById = Object.fromEntries(industries.map((i) => [i.id, i])) as Record<Industry['id'], Industry>;
