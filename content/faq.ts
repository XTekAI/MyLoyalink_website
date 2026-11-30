import type {L, Locale} from '@/lib/i18n';
import type {Faq} from './types';
import {plans} from './plans';

type Entry = {id: string; q: L<string>; a: L<string>};
type Group = {id: string; title: L<string>; entries: Entry[]};
const entry = (id: string, enQ: string, enA: string, esQ: string, esA: string): Entry => ({id, q: {en: enQ, es: esQ}, a: {en: enA, es: esA}});
const [startup, business, enterprise] = plans.map(p => p.price.replace('.00', ''));

/** Product facts come from the approved plans, feature content and published privacy policy.
 * Research and unresolved product questions: docs/seo/faq-research-2026-11-30.json.
 */
export const faqGroups: Group[] = [
  {
    id: 'choosing', title: {en: 'Choosing a loyalty platform', es: 'Elegir una plataforma de fidelización'}, entries: [
      entry('what-is',
        'What is a digital loyalty program for a small business?',
        'A digital loyalty program records eligible visits or purchases and rewards customers for coming back. MyLoyalink uses branded stamp cards saved in Apple Wallet or Google Wallet. The business sets the stamp cycle and rewards, while staff manage stamps and redemptions from a dashboard.',
        '¿Qué es un programa de fidelización digital para un pequeño negocio?',
        'Un programa de fidelización digital registra visitas o compras válidas y premia a los clientes que regresan. MyLoyalink utiliza tarjetas de sellos con la marca del negocio, guardadas en Apple Wallet o Google Wallet. El negocio define el ciclo y los premios; su equipo gestiona los sellos y canjes desde un panel.'),
      entry('choose-platform',
        'How do I choose a loyalty platform for my coffee shop, salon or store?',
        'Compare the customer signup process, staff workflow, monthly cost, reward rules and reporting. Check whether customers need another app and whether you need automatic POS integration. MyLoyalink is an option for businesses seeking wallet stamp cards and reminders managed from a separate dashboard. Test joining, stamping and redeeming before choosing a platform.',
        '¿Cómo elijo una plataforma de fidelización para mi cafetería, salón o tienda?',
        'Compara el registro del cliente, el trabajo en mostrador, el costo mensual, las reglas de premios y los reportes. Revisa si exige otra app o una integración automática con la caja. MyLoyalink es una opción para negocios que buscan tarjetas de sellos en el wallet y recordatorios gestionados desde un panel. Prueba el registro, los sellos y el canje antes de elegir.'),
      entry('business-fit',
        'Which businesses can use MyLoyalink?',
        'MyLoyalink is designed for businesses with repeat customers, including barbershops, beauty salons, nail salons, restaurants, coffee shops, mobile detailing and retail stores. The stamp cycle and reward should fit how often people realistically return. A business serving mostly one-time visitors should assess whether a repeat-visit program fits its audience.',
        '¿Para qué negocios sirve MyLoyalink?',
        'MyLoyalink está pensado para negocios con clientes recurrentes: barberías, salones de belleza, salones de uñas, restaurantes, cafeterías, detailing móvil y tiendas. El ciclo de sellos y el premio deben corresponder a la frecuencia real de visita. Si tu negocio atiende sobre todo a visitantes de una sola vez, evalúa si un programa de visitas recurrentes encaja con tu público.'),
      entry('paper-vs-digital',
        'What is the difference between a paper punch card and a digital stamp card?',
        'A paper punch card is inexpensive to print and staff mark it by hand. A MyLoyalink digital stamp card is stored in a compatible wallet, while stamps and redemptions are recorded in the dashboard. Digital cards also support reminders and activity reporting. Compare the subscription cost and staff workflow with the needs of your customers.',
        '¿Qué diferencia hay entre una tarjeta de sellos de papel y una digital?',
        'Una tarjeta de papel cuesta poco imprimirla y el personal la marca a mano. Una tarjeta digital de MyLoyalink se guarda en un wallet compatible y sus sellos y canjes se registran en el panel. La versión digital también permite recordatorios y reportes de actividad. Compara el costo de la suscripción y el trabajo del equipo con las necesidades de tus clientes.'),
      entry('existing-pos',
        'Do I need to replace my cash register or POS to use MyLoyalink?',
        'MyLoyalink provides a dashboard where authorized staff add stamps and record redemptions alongside the business checkout process. This workflow does not require replacing your cash register. Automatic transaction syncing with a particular POS is a separate requirement: confirm compatibility with the MyLoyalink team before relying on an integration.',
        '¿Necesito cambiar mi caja o TPV para usar MyLoyalink?',
        'MyLoyalink ofrece un panel donde el personal autorizado añade sellos y registra canjes junto al proceso de cobro del negocio. Este flujo no exige sustituir tu caja. La sincronización automática de compras con un TPV concreto es un requisito distinto: confirma la compatibilidad con el equipo de MyLoyalink antes de contar con esa integración.'),
    ],
  },
  {
    id: 'cards', title: {en: 'Cards and everyday use', es: 'Tarjetas y uso diario'}, entries: [
      entry('customer-app',
        'Do customers need to download a loyalty app?',
        'Customers do not need a separate MyLoyalink loyalty app. They save the business card in Apple Wallet or Google Wallet on a compatible device. Google Wallet may need to be installed and configured if it is not already available on the phone. Wallet availability and supported passes vary by country and device.',
        '¿Mis clientes tienen que descargar una app de fidelización?',
        'Los clientes no necesitan una app de fidelización de MyLoyalink. Guardan la tarjeta del negocio en Apple Wallet o Google Wallet desde un dispositivo compatible. Si Google Wallet no está disponible en su teléfono, puede ser necesario instalarlo y configurarlo. La disponibilidad del wallet y sus pases varía según el país y el dispositivo.'),
      entry('join',
        'How does a customer join a MyLoyalink loyalty program?',
        'The customer scans the business QR code or opens its join link, completes the enrollment form and saves the card in a compatible wallet. On later visits, staff use the business dashboard to add eligible stamps or handle a reward redemption. Display the QR and explain the reward clearly at the counter.',
        '¿Cómo se une un cliente a un programa de MyLoyalink?',
        'El cliente escanea el QR del negocio o abre su enlace de registro, completa el formulario y guarda la tarjeta en un wallet compatible. En las siguientes visitas, el equipo utiliza el panel para añadir los sellos correspondientes o registrar el canje de un premio. Coloca el QR en el mostrador y explica el premio con claridad.'),
      entry('stamp-permissions',
        'Can customers add their own stamps or claim a reward twice?',
        'In the MyLoyalink workflow, authorized business staff add stamps and manage redemptions through the dashboard. Customers use their wallet card to view their progress. Assign appropriate staff roles and check that each stamp and redemption matches your program rules. These controls support oversight; they are not a guarantee against every kind of misuse.',
        '¿Los clientes pueden añadir sus propios sellos o canjear dos veces un premio?',
        'En el flujo de MyLoyalink, el personal autorizado añade sellos y gestiona los canjes desde el panel. El cliente utiliza su tarjeta del wallet para consultar su progreso. Asigna los roles adecuados y comprueba que cada sello y canje cumpla las reglas del programa. Estos controles facilitan la supervisión; no garantizan que nunca pueda haber un uso indebido.'),
      entry('reward-rules',
        'Can I choose the number of stamps and the rewards?',
        'Yes. MyLoyalink lets the business define the stamp cycle and place rewards at milestones. Choose a reward customers understand and a target that fits their normal visit frequency. State which purchases qualify, what the reward includes and how it is redeemed. Check the cost of fulfilling the reward before launching the program.',
        '¿Puedo elegir cuántos sellos se necesitan y qué premio recibe el cliente?',
        'Sí. MyLoyalink permite definir el ciclo de sellos y colocar premios en sus metas. Elige un premio fácil de entender y una meta acorde a la frecuencia habitual de visita. Explica qué compras cuentan, qué incluye el premio y cómo se canjea. Revisa el costo de entregar ese premio antes de lanzar el programa.'),
      entry('countries',
        'Does MyLoyalink work on iPhone and Android in my country?',
        'MyLoyalink supports cards for Apple Wallet and Google Wallet, with website content in English and Spanish. Customers need a compatible device and access to the relevant wallet service. Country availability, supported pass features and notification behavior can differ. Test a card on the devices your customers use before launching in a new market.',
        '¿MyLoyalink funciona en iPhone y Android en mi país?',
        'MyLoyalink admite tarjetas para Apple Wallet y Google Wallet y ofrece el sitio en inglés y español. Los clientes necesitan un dispositivo compatible y acceso al wallet correspondiente. La disponibilidad por país, las funciones de los pases y las notificaciones pueden variar. Prueba una tarjeta en los dispositivos de tus clientes antes de lanzarlo en un mercado nuevo.'),
    ],
  },
  {
    id: 'notifications', title: {en: 'Reminders and notifications', es: 'Recordatorios y notificaciones'}, entries: [
      entry('notification-types',
        'What types of loyalty notifications does MyLoyalink offer?',
        'MyLoyalink offers three notification categories: automatic reminders for birthdays, loyalty anniversaries, inactivity and an approaching reward; GeoPush for location-based relevance; and announcements the business writes and schedules. Automation availability depends on the plan. Scheduled announcement limits are 4 per program on Startup, 8 on Business and 16 on Enterprise.',
        '¿Qué tipos de notificaciones de fidelización ofrece MyLoyalink?',
        'MyLoyalink ofrece tres categorías: recordatorios automáticos de cumpleaños, aniversario de fidelidad, inactividad y premio cercano; GeoPush por ubicación; y anuncios que el negocio escribe y programa. La disponibilidad de las automatizaciones depende del plan. Los límites de anuncios programados son 4 por programa en Startup, 8 en Business y 16 en Enterprise.'),
      entry('inactive-customers',
        'Can MyLoyalink remind customers who have stopped visiting?',
        'MyLoyalink includes an inactivity reminder among its automatic notification scenarios, subject to plan availability. A business can use it to invite customers back with a relevant message or reward. Choose an inactivity period that makes sense for your industry, then review visits and redemptions after the reminder rather than assuming every recipient returns.',
        '¿MyLoyalink puede recordarles volver a los clientes que dejaron de visitar?',
        'MyLoyalink incluye el recordatorio de inactividad entre sus escenarios de notificación automática, según la disponibilidad del plan. El negocio puede utilizarlo para invitar al cliente a volver con un mensaje o premio relevante. Elige un período de inactividad adecuado a tu sector y revisa las visitas y canjes posteriores para evaluar el resultado.'),
      entry('geopush',
        'What is GeoPush, and is it the same as sending an SMS?',
        'GeoPush uses locations associated with a wallet card to help surface it when the customer is nearby. It is not an SMS campaign. Display depends on the wallet platform, device permissions and settings; it should not be treated as a guaranteed alert at an exact distance. MyLoyalink includes 1, 5 or 10 GeoPush spots per program, depending on the plan.',
        '¿Qué es GeoPush y equivale a enviar un SMS?',
        'GeoPush utiliza ubicaciones asociadas a la tarjeta del wallet para ayudar a mostrarla cuando el cliente está cerca. No equivale a una campaña de SMS. Su aparición depende del wallet, los permisos y los ajustes del dispositivo; no es un aviso garantizado a una distancia exacta. MyLoyalink incluye 1, 5 o 10 puntos GeoPush por programa, según el plan.'),
      entry('notification-delivery',
        'Will every customer receive every wallet notification?',
        'Notification display is controlled partly by Apple Wallet or Google Wallet and the customer device settings. Saving a card does not guarantee that every message appears on every lock screen. Check wallet permissions and test the intended notification on supported devices. Confirm platform-specific delivery and messaging restrictions with MyLoyalink before planning a campaign.',
        '¿Todos los clientes reciben todas las notificaciones del wallet?',
        'La aparición de una notificación depende en parte de Apple Wallet o Google Wallet y de los ajustes del dispositivo del cliente. Guardar la tarjeta no garantiza que cada mensaje aparezca en todas las pantallas de bloqueo. Revisa los permisos y prueba el aviso en dispositivos compatibles. Confirma con MyLoyalink las condiciones de envío de cada plataforma antes de preparar una campaña.'),
    ],
  },
  {
    id: 'plans', title: {en: 'Pricing, plans and growth', es: 'Precios, planes y crecimiento'}, entries: [
      entry('pricing',
        'How much does MyLoyalink cost, and is there a free trial?',
        `MyLoyalink costs ${startup} per month for Startup, ${business} for Business and ${enterprise} for Enterprise, in USD. Every plan offers a 14-day free trial without a credit card to begin. Compare user, program, GeoPush and announcement limits when choosing a plan, and include the cost of the rewards your business will provide.`,
        '¿Cuánto cuesta MyLoyalink y tiene prueba gratis?',
        `MyLoyalink cuesta ${startup} al mes en Startup, ${business} en Business y ${enterprise} en Enterprise, en USD. Todos los planes ofrecen 14 días de prueba gratis sin tarjeta de crédito para comenzar. Compara los límites de usuarios, programas, GeoPush y anuncios al elegir el plan, y considera también el costo de los premios que entregará tu negocio.`),
      entry('plan-selection',
        'Which MyLoyalink plan fits my team?',
        'Startup includes 1 user and 1 loyalty program. Business includes up to 3 users and 10 programs. Enterprise includes up to 10 users and 50 programs. GeoPush spots and scheduled announcement limits also increase by plan. Choose based on the staff accounts and programs you need; confirm which automatic notifications are available before subscribing.',
        '¿Qué plan de MyLoyalink necesita mi equipo?',
        'Startup incluye 1 usuario y 1 programa de fidelización. Business incluye hasta 3 usuarios y 10 programas. Enterprise incluye hasta 10 usuarios y 50 programas. Los límites de puntos GeoPush y anuncios programados también aumentan según el plan. Elige según los accesos del equipo y los programas que necesitas; confirma las automatizaciones disponibles antes de contratar.'),
      entry('customer-limits',
        'Does MyLoyalink charge for each customer enrolled in my loyalty program?',
        'The published Startup, Business and Enterprise plans include unlimited enrollments through your link or QR code. Their listed differences concern users, loyalty programs, GeoPush spots and announcements. Unlimited enrollments does not mean unlimited staff accounts, programs or messages. Review the current plan details for those limits.',
        '¿MyLoyalink cobra por cada cliente registrado en el programa?',
        'Los planes publicados Startup, Business y Enterprise incluyen registros ilimitados mediante tu enlace o QR. Sus diferencias indicadas son usuarios, programas de fidelización, puntos GeoPush y anuncios. Los registros ilimitados no significan accesos de personal, programas o mensajes ilimitados. Revisa los detalles del plan para consultar esos límites.'),
      entry('multiple-locations',
        'Can I run a loyalty program across several locations?',
        'MyLoyalink supports a shared program across locations or separate programs where the account plan allows them. Stamps can count across locations that share the same program. Business includes up to 10 programs and Enterprise up to 50. Check the staff access and GeoPush locations you need as well as the number of storefronts.',
        '¿Puedo usar un programa de fidelización en varias sucursales?',
        'MyLoyalink permite compartir un programa entre sucursales o utilizar programas separados cuando el plan lo permite. Los sellos pueden contar en los locales que comparten el mismo programa. Business incluye hasta 10 programas y Enterprise hasta 50. Revisa también los accesos del personal y las ubicaciones GeoPush que necesitas.'),
      entry('migration',
        'Can I import existing customers or move my current loyalty program?',
        'Import, export and balance migration capabilities must be confirmed with the MyLoyalink team for your account before switching. Explain which system you use, what customer data you can export and whether existing stamps or rewards need to be preserved. Do not assume a ready-made connector or automatic migration is included in a plan.',
        '¿Puedo importar mis clientes o trasladar mi programa de fidelización actual?',
        'Antes de cambiar de sistema, confirma con el equipo de MyLoyalink las opciones de importación, exportación y traslado de saldos para tu cuenta. Indica qué sistema utilizas, qué datos puedes exportar y si necesitas conservar sellos o premios existentes. No des por incluida una conexión automática ni una migración completa dentro de un plan.'),
    ],
  },
  {
    id: 'results', title: {en: 'Results, privacy and getting started', es: 'Resultados, privacidad y puesta en marcha'}, entries: [
      entry('worth-it',
        'Is a loyalty program worth it for a small business?',
        'A loyalty program is worth testing when customers have a reason to return and the business can afford the reward. Subscription cost, reward cost, staff time and additional repeat visits all matter. MyLoyalink provides stamp cards, reminders and activity reporting; it does not guarantee a sales increase. Compare results with your previous activity before expanding the program.',
        '¿Vale la pena un programa de fidelización para un pequeño negocio?',
        'Conviene probarlo cuando los clientes tienen motivos para regresar y el negocio puede asumir el costo del premio. Importan la suscripción, los premios, el tiempo del equipo y las visitas recurrentes adicionales. MyLoyalink ofrece tarjetas, recordatorios y reportes de actividad; no garantiza un aumento de ventas. Compara los resultados con la actividad previa antes de ampliar el programa.'),
      entry('measure-results',
        'How can I tell whether my loyalty program is working?',
        'Review repeat visits, stamps issued, rewards redeemed and the cost of fulfilling those rewards. MyLoyalink provides stamps, redemptions and customer activity in its dashboard. Compare similar periods and account for seasonal changes or other promotions. An increase in enrollments alone does not prove the program generated additional sales.',
        '¿Cómo sé si mi programa de fidelización está funcionando?',
        'Revisa las visitas recurrentes, los sellos emitidos, los premios canjeados y el costo de entregarlos. MyLoyalink muestra sellos, canjes y actividad de clientes en su panel. Compara períodos similares y considera la temporada u otras promociones. Tener más registros, por sí solo, no demuestra que el programa haya generado ventas adicionales.'),
      entry('customer-data',
        'Who is responsible for the customer data in a MyLoyalink loyalty program?',
        'The business running the loyalty program decides how its customer data is collected and used. MyLoyalink processes that loyalty data under instructions from the business, as described in its privacy policy. Customers should normally contact the business first to access, correct or delete their loyalty information. Business owners should review the policy and provide an appropriate notice when enrolling customers.',
        '¿Quién es responsable de los datos de los clientes en un programa de MyLoyalink?',
        'El negocio que gestiona el programa decide cómo recopila y utiliza los datos de sus clientes. MyLoyalink procesa esos datos de fidelización siguiendo sus instrucciones, según su política de privacidad. Para consultar, corregir o eliminar esa información, el cliente normalmente debe dirigirse primero al negocio. Revisa la política y proporciona el aviso adecuado al registrar clientes.'),
      entry('getting-started',
        'How do I start a loyalty program with MyLoyalink?',
        'Start the MyLoyalink 14-day trial, choose a plan and design your card with your business logo, colors, stamp cycle and rewards. Share the enrollment link or QR code with customers. Before promoting it, test the full process with your staff: join, save the card, add a qualifying stamp and record a reward redemption.',
        '¿Cómo empiezo un programa de fidelización con MyLoyalink?',
        'Comienza la prueba de 14 días de MyLoyalink, elige un plan y diseña la tarjeta con el logo, los colores, el ciclo de sellos y los premios de tu negocio. Comparte el enlace o QR de registro. Antes de promocionarlo, prueba el proceso con tu equipo: registrarse, guardar la tarjeta, añadir un sello válido y registrar un canje.'),
    ],
  },
];

export function getFaqGroups(locale: Locale) {
  return faqGroups.map(group => ({id: group.id, title: group.title[locale], faqs: group.entries.map(e => ({q: e.q[locale], a: e.a[locale]}))}));
}

export function getAllFaqs(locale: Locale): Faq[] {
  return getFaqGroups(locale).flatMap(group => group.faqs);
}

const homeIds = ['what-is', 'customer-app', 'existing-pos', 'pricing', 'notification-types', 'countries', 'getting-started'];
const entries = faqGroups.flatMap(group => group.entries);
export function getFaq(id: string, locale: Locale): Faq {
  const e = entries.find(item => item.id === id);
  if (!e) throw new Error(`Unknown FAQ: ${id}`);
  return {q: e.q[locale], a: e.a[locale]};
}
const forHome = (locale: Locale) => homeIds.map(id => getFaq(id, locale));
export const homeFaq: L<Faq[]> = {en: forHome('en'), es: forHome('es')};
