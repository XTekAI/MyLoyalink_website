import type {L} from '@/lib/i18n';
import type {Faq, SectionPage} from './types';

export const homeSeo: SectionPage = {
  keyword: {en: 'digital loyalty program', es: 'programa de fidelización digital'},
  h1: {en: 'The digital loyalty program that turns first visits into regulars', es: 'El programa de fidelización digital que hace que tus clientes vuelvan'},
  title: {en: 'Digital Loyalty Program in Apple & Google Wallet | MyLoyalink', es: 'Programa de fidelización digital | MyLoyalink'},
  description: {
    en: 'Create a branded loyalty card in Apple Wallet and Google Wallet. Stamps, rewards and automatic reminders that bring customers back. 14 days free.',
    es: 'Crea tu tarjeta de fidelidad en Apple Wallet y Google Wallet. Sellos, premios y recordatorios automáticos que traen de vuelta a tus clientes.',
  },
  intro: {en: '', es: ''},
};

export const sectionPages: Record<'pricing' | 'how' | 'faq' | 'about' | 'features' | 'industries' | 'privacy' | 'terms' | 'cookies', SectionPage> = {
  privacy: {
    keyword: {en: 'privacy policy', es: 'política de privacidad'},
    h1: {en: 'Privacy policy', es: 'Política de privacidad'},
    title: {en: 'Privacy Policy | MyLoyalink', es: 'Política de privacidad | MyLoyalink'},
    description: {en: 'How MyLoyalink collects, uses, shares and protects information for business owners and their customers.', es: 'Cómo MyLoyalink recopila, usa, comparte y protege la información de los negocios y de sus clientes.'},
    intro: {en: '', es: ''},
  },
  terms: {
    keyword: {en: 'terms of service', es: 'términos de servicio'},
    h1: {en: 'Terms of service', es: 'Términos de servicio'},
    title: {en: 'Terms of Service | MyLoyalink', es: 'Términos de servicio | MyLoyalink'},
    description: {en: 'The terms that govern the use of the MyLoyalink digital loyalty platform.', es: 'Los términos que rigen el uso de la plataforma de fidelización digital MyLoyalink.'},
    intro: {en: '', es: ''},
  },
  cookies: {
    keyword: {en: 'cookie policy', es: 'política de cookies'},
    h1: {en: 'Cookie policy', es: 'Política de cookies'},
    title: {en: 'Cookie Policy | MyLoyalink', es: 'Política de cookies | MyLoyalink'},
    description: {en: 'Which cookies MyLoyalink uses and how you can manage them.', es: 'Qué cookies usa MyLoyalink y cómo puedes gestionarlas.'},
    intro: {en: '', es: ''},
  },
  pricing: {
    keyword: {en: 'loyalty program pricing', es: 'precios del programa de fidelización'},
    h1: {en: 'Loyalty program pricing that grows with you', es: 'Precios del programa de fidelización que crecen contigo'},
    title: {en: 'Loyalty Program Pricing | MyLoyalink', es: 'Precios del programa de fidelización | MyLoyalink'},
    description: {en: 'Simple plans in USD: Startup $29, Business $49 and Enterprise $99 per month. Start with a 14-day free trial, no credit card.', es: 'Planes simples en USD: Startup 29, Business 49 y Enterprise 99 al mes. Empieza con 14 días gratis, sin tarjeta de crédito.'},
    intro: {en: 'Pick a plan that fits your team. Scale up when you are ready.', es: 'Elige el plan que se adapte a tu equipo. Crece cuando estés listo.'},
  },
  how: {
    keyword: {en: 'how a digital loyalty card works', es: 'cómo funciona una tarjeta de fidelidad digital'},
    h1: {en: 'How a digital loyalty card works, in three steps', es: 'Cómo funciona una tarjeta de fidelidad digital, en tres pasos'},
    title: {en: 'How a Digital Loyalty Card Works | MyLoyalink', es: 'Cómo funciona una tarjeta de fidelidad digital'},
    description: {en: 'Design your card, share your QR and stamp at the counter. See how MyLoyalink works for you and for your customers.', es: 'Diseña tu tarjeta, comparte tu QR y sella en el mostrador. Mira cómo funciona MyLoyalink para ti y para tus clientes.'},
    intro: {en: 'Live the same day. No app for your customers, no hardware for you.', es: 'En vivo el mismo día. Sin app para tus clientes y sin equipo especial para ti.'},
  },
  faq: {
    keyword: {en: 'digital loyalty card questions', es: 'preguntas sobre tarjetas de fidelidad digitales'},
    h1: {en: 'Digital loyalty card questions, answered', es: 'Preguntas sobre tarjetas de fidelidad digitales, respondidas'},
    title: {en: 'Digital Loyalty Card FAQ | MyLoyalink', es: 'Preguntas frecuentes | MyLoyalink'},
    description: {en: 'Answers about wallet cards, notifications, GeoPush, plans and setup. Everything owners ask before starting with MyLoyalink.', es: 'Respuestas sobre tarjetas en el wallet, notificaciones, GeoPush, planes y configuración. Todo lo que preguntan los dueños antes de empezar.'},
    intro: {en: 'Still have questions? Write to info@myloyalink.com.', es: '¿Tienes más preguntas? Escríbenos a info@myloyalink.com.'},
  },
  about: {
    keyword: {en: 'about myloyalink', es: 'sobre myloyalink'},
    h1: {en: 'About MyLoyalink', es: 'Sobre MyLoyalink'},
    title: {en: 'About MyLoyalink', es: 'Sobre MyLoyalink'},
    description: {en: 'MyLoyalink builds digital loyalty cards for local businesses: Apple Wallet and Google Wallet cards, stamps, rewards and notifications.', es: 'MyLoyalink crea tarjetas de fidelidad digitales para negocios locales: Apple Wallet y Google Wallet, sellos, premios y notificaciones.'},
    intro: {en: '', es: ''},
  },
  features: {
    keyword: {en: 'loyalty program features', es: 'funciones del programa de fidelización'},
    h1: {en: 'Loyalty program features built for busy shops', es: 'Funciones del programa de fidelización para negocios ocupados'},
    title: {en: 'Loyalty Program Features | MyLoyalink', es: 'Funciones del programa de fidelización | MyLoyalink'},
    description: {en: 'Wallet cards, stamps and rewards, automatic notifications, scheduled announcements, GeoPush and a simple dashboard for your team.', es: 'Tarjetas en el wallet, sellos y premios, notificaciones automáticas, anuncios programados, GeoPush y un panel simple para tu equipo.'},
    intro: {en: 'Stamps, cards, notifications, team roles. One stack.', es: 'Sellos, tarjetas, notificaciones y roles de equipo. Todo en uno.'},
  },
  industries: {
    keyword: {en: 'loyalty program by industry', es: 'programa de fidelización por industria'},
    h1: {en: 'A loyalty program by industry, for every business people return to', es: 'Un programa de fidelización por industria, para cada negocio al que la gente vuelve'},
    title: {en: 'Loyalty Program by Industry | MyLoyalink', es: 'Programa de fidelización por industria | MyLoyalink'},
    description: {en: 'Barbershops, salons, nail salons, restaurants, coffee shops, mobile detailing and retail stores use MyLoyalink to bring customers back.', es: 'Barberías, salones, uñas, restaurantes, cafeterías, detailing móvil y tiendas usan MyLoyalink para que sus clientes vuelvan.'},
    intro: {en: 'If your customers come back, MyLoyalink works for you.', es: 'Si tus clientes regresan, MyLoyalink funciona para ti.'},
  },
};

export const homeFaq: L<Faq[]> = {
  en: [
    {q: 'Do my customers need to download an app?', a: 'No. The card lives in Apple Wallet or Google Wallet, which are already on their phone.'},
    {q: 'What kind of business can use it?', a: 'Any business where customers come back: barbershops, beauty and nail salons, restaurants, coffee shops, mobile detailing, retail stores and more.'},
    {q: 'Does it work in my country?', a: 'Yes. It works wherever Apple Wallet and Google Wallet are available, in English and Spanish.'},
    {q: 'What notifications can I send?', a: 'Three kinds: automatic ones (birthday, loyalty anniversary, inactivity and reward almost there), GeoPush when customers are nearby, and your own announcements scheduled for the day and time you choose.'},
    {q: 'How long does setup take?', a: 'Most businesses design the card, print the QR and start stamping the same day.'},
    {q: 'Is there a free trial?', a: 'Yes. Every plan starts with a 14-day free trial, no credit card to begin.'},
  ],
  es: [
    {q: '¿Mis clientes tienen que descargar una app?', a: 'No. La tarjeta vive en Apple Wallet o Google Wallet, que ya vienen en su celular.'},
    {q: '¿Qué tipo de negocio puede usarlo?', a: 'Cualquier negocio donde los clientes regresan: barberías, salones de belleza y de uñas, restaurantes, cafeterías, detailing móvil, tiendas y más.'},
    {q: '¿Funciona en mi país?', a: 'Sí. Funciona donde estén disponibles Apple Wallet y Google Wallet, en inglés y en español.'},
    {q: '¿Qué notificaciones puedo enviar?', a: 'Tres tipos: automáticas (cumpleaños, aniversario, inactividad y premio a la vuelta), GeoPush cuando tus clientes están cerca y tus propios anuncios programados para el día y la hora que elijas.'},
    {q: '¿Cuánto tarda la configuración?', a: 'La mayoría de los negocios diseña la tarjeta, imprime el QR y empieza a sellar el mismo día.'},
    {q: '¿Hay prueba gratis?', a: 'Sí. Todos los planes empiezan con 14 días gratis, sin tarjeta de crédito.'},
  ],
};
