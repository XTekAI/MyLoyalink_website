import type {Feature} from './types';

export const features: Feature[] = [
  {
    id: 'wallet',
    icon: 'wallet',
    name: {en: 'Wallet loyalty cards', es: 'Tarjetas en el wallet'},
    keyword: {en: 'apple wallet and google wallet loyalty cards', es: 'tarjetas de fidelidad para apple wallet y google wallet'},
    h1: {en: 'Apple Wallet and Google Wallet loyalty cards with your brand', es: 'Tarjetas de fidelidad para Apple Wallet y Google Wallet con tu marca'},
    title: {en: 'Apple Wallet & Google Wallet Loyalty Cards | MyLoyalink', es: 'Tarjetas de fidelidad para Apple y Google Wallet'},
    description: {
      en: 'A branded digital loyalty card your customers save in Apple Wallet or Google Wallet. Your logo and colors, no app to download.',
      es: 'Una tarjeta de fidelidad digital con tu marca que tus clientes guardan en Apple Wallet o Google Wallet. Tu logo y colores, sin descargar apps.',
    },
    intro: {
      en: 'Your card sits next to their bank cards and boarding passes. It updates by itself every time you add a stamp.',
      es: 'Tu tarjeta queda junto a sus tarjetas del banco y sus pases de abordar. Se actualiza sola cada vez que pones un sello.',
    },
    bullets: {
      en: ['Your logo, colors and layout', 'Works on iPhone and Android', 'Phone-first signup from a link or QR', 'Unlimited enrollments on every plan'],
      es: ['Tu logo, colores y diseño', 'Funciona en iPhone y Android', 'Registro desde el celular con un enlace o QR', 'Registros ilimitados en todos los planes'],
    },
    faqs: {
      en: [
        {q: 'Do customers need to download an app?', a: 'No. Apple Wallet and Google Wallet come with their phone.'},
        {q: 'Can I change the card design later?', a: 'Yes. Update the logo, colors or layout from your dashboard.'},
        {q: 'Does it work in my country?', a: 'It works wherever Apple Wallet and Google Wallet are available.'},
      ],
      es: [
        {q: '¿Mis clientes tienen que descargar una app?', a: 'No. Apple Wallet y Google Wallet ya vienen en su celular.'},
        {q: '¿Puedo cambiar el diseño de la tarjeta después?', a: 'Sí. Cambia el logo, los colores o el diseño desde tu panel.'},
        {q: '¿Funciona en mi país?', a: 'Funciona donde estén disponibles Apple Wallet y Google Wallet.'},
      ],
    },
  },
  {
    id: 'automated',
    icon: 'cumpleanos',
    name: {en: 'Automatic notifications', es: 'Notificaciones automáticas'},
    keyword: {en: 'automated customer notifications', es: 'notificaciones automáticas para clientes'},
    h1: {en: 'Automated customer notifications that bring them back', es: 'Notificaciones automáticas para clientes que los hacen volver'},
    title: {en: 'Automated Customer Notifications | MyLoyalink', es: 'Notificaciones automáticas para clientes | MyLoyalink'},
    description: {
      en: 'Birthday gifts, loyalty anniversaries, win-back offers and reward reminders sent automatically to your customers phones.',
      es: 'Regalos de cumpleaños, aniversarios, ofertas para quien dejó de venir y avisos de premio, enviados solos al celular de tus clientes.',
    },
    intro: {
      en: 'Set the reward and the message once. MyLoyalink sends it at the right moment, straight to the lock screen.',
      es: 'Configura el premio y el mensaje una vez. MyLoyalink lo envía en el momento justo, directo a la pantalla del celular.',
    },
    bullets: {
      en: [
        'Birthday: a gift on their day',
        'Loyalty anniversary: celebrate one year in your program',
        'Inactivity: win back customers who stopped coming',
        'Reward almost there: a nudge at 8 or 9 of 10 stamps',
        'Availability of each automation depends on your plan',
      ],
      es: [
        'Cumpleaños: un regalo en su día',
        'Aniversario de fidelidad: celebra un año en tu programa',
        'Inactividad: recupera a quien dejó de venir',
        'Premio a la vuelta: un aviso con 8 o 9 de 10 sellos',
        'La disponibilidad de cada automatización depende de tu plan',
      ],
    },
    faqs: {
      en: [
        {q: 'When does the inactivity message go out?', a: 'After the number of days without a visit that you choose, with the offer you set.'},
        {q: 'Can I edit the messages?', a: 'Yes. You choose the text and the reward for each automation.'},
        {q: 'Are all automations in every plan?', a: 'Availability depends on your plan. Check the pricing page or ask our team.'},
      ],
      es: [
        {q: '¿Cuándo sale el mensaje por inactividad?', a: 'Después de los días sin visita que elijas, con la oferta que definas.'},
        {q: '¿Puedo editar los mensajes?', a: 'Sí. Tú eliges el texto y el premio de cada automatización.'},
        {q: '¿Todas las automatizaciones están en todos los planes?', a: 'La disponibilidad depende de tu plan. Revisa la página de precios o pregunta a nuestro equipo.'},
      ],
    },
  },
  {
    id: 'scheduled',
    icon: 'notificacion',
    name: {en: 'Scheduled announcements', es: 'Anuncios programados'},
    keyword: {en: 'scheduled push notifications', es: 'notificaciones programadas'},
    h1: {en: 'Scheduled push notifications for your slow days', es: 'Notificaciones programadas para tus días flojos'},
    title: {en: 'Scheduled Push Notifications for Customers | MyLoyalink', es: 'Notificaciones programadas para clientes | MyLoyalink'},
    description: {
      en: 'Write your own message, pick the day and time, and it lands on every cardholder lock screen. Perfect for slow Tuesdays and new products.',
      es: 'Escribe tu mensaje, elige día y hora, y llega a la pantalla de todos los que tienen tu tarjeta. Ideal para martes flojos y novedades.',
    },
    intro: {
      en: 'Slow Tuesday? Happy hour? New item on the menu? Write it, schedule it, done.',
      es: '¿Martes flojo? ¿Happy hour? ¿Algo nuevo en el menú? Escríbelo, prográmalo y listo.',
    },
    bullets: {
      en: ['Write any message you want', 'Pick the exact day and time', 'Reaches every cardholder lock screen', 'Startup: up to 4 announcements per program', 'Business: up to 8 per program', 'Enterprise: up to 16 per program'],
      es: ['Escribe el mensaje que quieras', 'Elige el día y la hora exactos', 'Llega a la pantalla de todos los que tienen tu tarjeta', 'Startup: hasta 4 anuncios por programa', 'Business: hasta 8 por programa', 'Enterprise: hasta 16 por programa'],
    },
    faqs: {
      en: [
        {q: 'How many announcements can I send?', a: 'Startup includes up to 4 per program, Business up to 8 and Enterprise up to 16.'},
        {q: 'Can I schedule for later?', a: 'Yes. Choose any future day and time, or send it now.'},
        {q: 'Is it spam?', a: 'Only people who saved your card receive it, and they can remove the card anytime.'},
      ],
      es: [
        {q: '¿Cuántos anuncios puedo enviar?', a: 'Startup incluye hasta 4 por programa, Business hasta 8 y Enterprise hasta 16.'},
        {q: '¿Puedo programarlos para después?', a: 'Sí. Elige cualquier día y hora futuros, o envíalo ahora.'},
        {q: '¿Es spam?', a: 'Solo lo reciben quienes guardaron tu tarjeta, y pueden quitarla cuando quieran.'},
      ],
    },
  },
  {
    id: 'geopush',
    icon: 'geopush',
    name: {en: 'GeoPush', es: 'GeoPush'},
    keyword: {en: 'location-based push notifications', es: 'notificaciones por ubicación'},
    h1: {en: 'GeoPush: location-based push notifications near your door', es: 'GeoPush: notificaciones por ubicación cerca de tu negocio'},
    title: {en: 'GeoPush Location-Based Push Notifications | MyLoyalink', es: 'GeoPush: notificaciones por ubicación | MyLoyalink'},
    description: {
      en: 'Send a friendly nudge when a cardholder walks near your business. Location-based push notifications without email blasts.',
      es: 'Envía un aviso amable cuando alguien con tu tarjeta pasa cerca de tu negocio. Notificaciones por ubicación sin correos masivos.',
    },
    intro: {
      en: 'They walk by, their phone remembers you. GeoPush shows your message on the lock screen when a cardholder is near.',
      es: 'Pasan cerca y su celular se acuerda de ti. GeoPush muestra tu mensaje en la pantalla cuando alguien con tu tarjeta está cerca.',
    },
    bullets: {
      en: ['Set spots around your business', 'Startup: 1 GeoPush spot per program', 'Business: up to 5 per program', 'Enterprise: up to 10 per program', 'Works with your wallet card'],
      es: ['Define puntos alrededor de tu negocio', 'Startup: 1 punto GeoPush por programa', 'Business: hasta 5 por programa', 'Enterprise: hasta 10 por programa', 'Funciona con tu tarjeta del wallet'],
    },
    faqs: {
      en: [
        {q: 'Do customers need to share their location with an app?', a: 'No app is involved. The wallet card shows your message when the phone is near a spot you set.'},
        {q: 'How many spots can I have?', a: '1 per program on Startup, up to 5 on Business and up to 10 on Enterprise.'},
        {q: 'What should I write?', a: 'Short and useful: a walk-in offer, a daily special or a reminder of a reward they can claim.'},
      ],
      es: [
        {q: '¿Mis clientes tienen que compartir su ubicación con una app?', a: 'No hay ninguna app. La tarjeta del wallet muestra tu mensaje cuando el celular está cerca de un punto que definas.'},
        {q: '¿Cuántos puntos puedo tener?', a: '1 por programa en Startup, hasta 5 en Business y hasta 10 en Enterprise.'},
        {q: '¿Qué debería escribir?', a: 'Algo corto y útil: una oferta sin cita, el especial del día o un premio que pueden canjear.'},
      ],
    },
  },
  {
    id: 'stamps',
    icon: 'sellos',
    name: {en: 'Stamps and rewards', es: 'Sellos y recompensas'},
    keyword: {en: 'digital stamp card', es: 'tarjeta de sellos digital'},
    h1: {en: 'A digital stamp card with rewards at every milestone', es: 'Una tarjeta de sellos digital con premios en cada meta'},
    title: {en: 'Digital Stamp Card and Rewards | MyLoyalink', es: 'Tarjeta de sellos digital y recompensas | MyLoyalink'},
    description: {
      en: 'Set how many stamps close a cycle, place rewards at milestones and let staff stamp and redeem from the counter.',
      es: 'Define cuántos sellos cierran un ciclo, pon premios en cada meta y deja que tu equipo selle y canjee desde el mostrador.',
    },
    intro: {
      en: 'The punch card your customers already understand, with clear redemptions your staff can trust.',
      es: 'La tarjeta de sellos que tus clientes ya entienden, con canjes claros en los que tu equipo puede confiar.',
    },
    bullets: {
      en: ['Stamp rules you control', 'Rewards at each milestone', 'Explicit redemptions, no double claims', 'Counter-friendly flow for associates'],
      es: ['Reglas de sellos que tú controlas', 'Premios en cada meta', 'Canjes claros, sin cobros dobles', 'Flujo fácil en el mostrador para tu equipo'],
    },
    faqs: {
      en: [
        {q: 'Can customers fake stamps?', a: 'No. Only your team can add stamps from the dashboard.'},
        {q: 'Can I have more than one reward?', a: 'Yes. Place rewards at any milestone in the cycle.'},
        {q: 'What happens after the last stamp?', a: 'The customer redeems at the counter and a new cycle starts.'},
      ],
      es: [
        {q: '¿Los clientes pueden falsificar sellos?', a: 'No. Solo tu equipo puede poner sellos desde el panel.'},
        {q: '¿Puedo tener más de un premio?', a: 'Sí. Pon premios en cualquier meta del ciclo.'},
        {q: '¿Qué pasa después del último sello?', a: 'El cliente canjea en el mostrador y empieza un nuevo ciclo.'},
      ],
    },
  },
  {
    id: 'analytics',
    icon: 'wallet',
    name: {en: 'Dashboard and analytics', es: 'Panel y analítica'},
    keyword: {en: 'loyalty program analytics', es: 'analítica del programa de fidelización'},
    h1: {en: 'Loyalty program analytics that fit on one screen', es: 'Analítica del programa de fidelización en una sola pantalla'},
    title: {en: 'Loyalty Program Analytics Dashboard | MyLoyalink', es: 'Analítica del programa de fidelización | MyLoyalink'},
    description: {
      en: 'See stamps, redemptions and customer activity in one dashboard. Practical metrics for busy owners, with roles for your whole team.',
      es: 'Ve sellos, canjes y actividad de clientes en un solo panel. Métricas prácticas para dueños ocupados, con roles para todo tu equipo.',
    },
    intro: {
      en: 'Know who your regulars are and what keeps them coming back, without a heavy BI tool.',
      es: 'Conoce a tus clientes frecuentes y qué los hace volver, sin una herramienta de análisis pesada.',
    },
    bullets: {
      en: ['Stamps and redemptions over time', 'Customer list and visit history', 'Roles: admins, editors, viewers and counter associates', 'Account-level reporting'],
      es: ['Sellos y canjes en el tiempo', 'Lista de clientes e historial de visitas', 'Roles: administradores, editores, lectores y personal de mostrador', 'Reportes de toda la cuenta'],
    },
    faqs: {
      en: [
        {q: 'Who on my team can see the dashboard?', a: 'You assign roles. The number of users depends on your plan: 1, up to 3 or up to 10.'},
        {q: 'Can I export my customer list?', a: 'Ask our team about exports for your account.'},
        {q: 'Is it hard to learn?', a: 'No. It is built for owners and counter staff, not analysts.'},
      ],
      es: [
        {q: '¿Quién de mi equipo puede ver el panel?', a: 'Tú asignas los roles. La cantidad de usuarios depende de tu plan: 1, hasta 3 o hasta 10.'},
        {q: '¿Puedo exportar mi lista de clientes?', a: 'Pregunta a nuestro equipo por las exportaciones de tu cuenta.'},
        {q: '¿Es difícil de aprender?', a: 'No. Está hecho para dueños y personal de mostrador, no para analistas.'},
      ],
    },
  },
  {
    id: 'multilocation',
    icon: 'geopush',
    name: {en: 'Multi-location', es: 'Varias sucursales'},
    keyword: {en: 'multi-location loyalty program', es: 'programa de fidelización para varias sucursales'},
    h1: {en: 'One multi-location loyalty program for every storefront', es: 'Un programa de fidelización para varias sucursales a la vez'},
    title: {en: 'Multi-Location Loyalty Program | MyLoyalink', es: 'Fidelización para varias sucursales | MyLoyalink'},
    description: {
      en: 'Run one loyalty program across every location, or separate programs per brand. Stamps count wherever your customers visit.',
      es: 'Lleva un solo programa de fidelización en todas tus sucursales, o programas distintos por marca. Los sellos cuentan donde tu cliente vaya.',
    },
    intro: {
      en: 'No matter where your stores are, your loyalty program can be in all of them.',
      es: 'No importa dónde estén tus locales: tu programa de fidelización puede estar en todos.',
    },
    bullets: {
      en: ['One card across all locations', 'Business: up to 10 loyalty programs', 'Enterprise: up to 50 loyalty programs', 'Team roles per location'],
      es: ['Una tarjeta en todas las sucursales', 'Business: hasta 10 programas de fidelización', 'Enterprise: hasta 50 programas de fidelización', 'Roles de equipo por sucursal'],
    },
    faqs: {
      en: [
        {q: 'Do stamps count in every location?', a: 'Yes, when the locations share one program.'},
        {q: 'Can each location have its own program?', a: 'Yes. Business includes up to 10 programs and Enterprise up to 50.'},
        {q: 'Which plan do I need for several stores?', a: 'Most multi-location businesses start on Business. Large groups use Enterprise.'},
      ],
      es: [
        {q: '¿Los sellos cuentan en todas las sucursales?', a: 'Sí, cuando las sucursales comparten un mismo programa.'},
        {q: '¿Cada sucursal puede tener su propio programa?', a: 'Sí. Business incluye hasta 10 programas y Enterprise hasta 50.'},
        {q: '¿Qué plan necesito para varias tiendas?', a: 'La mayoría de los negocios con varias sucursales empieza con Business. Los grupos grandes usan Enterprise.'},
      ],
    },
  },
];

export const featureById = Object.fromEntries(features.map((f) => [f.id, f])) as Record<Feature['id'], Feature>;
