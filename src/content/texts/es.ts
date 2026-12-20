/*
  ТЕКСТИ САЙТУ ІСПАНСЬКОЮ. Будова — як в основному файлі uk.ts, пояснення до кожного тексту — там.
  Змінюйте лише те, що в лапках.
*/

import type { PluralForms } from '../../utils/countdown';
import type { Texts } from '../../utils/i18n';

/* ---------- Загальне ---------- */

export const site = {
  name: 'De los Cárpatos a Seúl',
  nameAccents: ['Cárpatos', 'Seúl'],
  title: 'De los Cárpatos a Seúl — peregrinación de los jóvenes de Úzhgorod a la Jornada Mundial de la Juventud 2027',
  description:
    'Los jóvenes de las comunidades neocatecumenales de Úzhgorod recogen donativos para peregrinar a Seúl en la JMJ (3–8 de agosto de 2027). Descubre cómo ayudar.',
  shareTitle: 'Peregrinación de los jóvenes de Úzhgorod a la JMJ 2027',
  shareDescription: 'Seúl, 3–8 de agosto de 2027. Apoya nuestro viaje.',
  helpButton: 'Ayudar',
  giftsButton: 'Regalos',
  homeLabel: 'al inicio de la página',
  skipLink: 'Ir al contenido',
  newTab: '(se abre en una pestaña nueva)',
  menu: {
    label: 'Menú principal',
    open: 'Abrir el menú',
    close: 'Cerrar el menú',
  },
  languages: 'Idioma de la web',
};

export const nav = [
  { label: 'Quiénes somos', href: '#about' },
  { label: 'El viaje', href: '#wyd' },
  { label: 'Cómo ayudar', href: '#help' },
  { label: 'Agradecimiento', href: '#thanks' },
  { label: 'Contacto', href: '#contacts' },
];

/* ---------- 1. Заголовок і вступ ---------- */

export const hero = {
  eventLine: ['Peregrinación 2027', 'Seúl', '3–8 de agosto'],
  lead: 'Estamos organizando una colecta benéfica para nuestra peregrinación a Seúl en agosto de 2027. Este viaje empieza ya hoy, y te invitamos a formar parte de nuestra misión: tu apoyo hace posible esta peregrinación, y nosotros llevaremos con gratitud tus intenciones hasta Corea del Sur.',
  note: 'Puedes conocer mejor el acontecimiento en la [web oficial de la Jornada Mundial de la Juventud 2027](https://wydseoul.org/en). Ten en cuenta que esta es la web de nuestro grupo de jóvenes, no un recurso oficial del evento.',
  buttons: {
    help: 'Cómo ayudar',
    about: 'Quiénes somos',
    wyd: 'Qué es la Jornada Mundial de la Juventud',
  },
  sticker: ['Seúl', '2027'],

  countdown: {
    title: 'Para el encuentro en Seúl falta',
    done: 'El encuentro en Seúl ya ha comenzado. ¡Gracias a todos los que nos han ayudado a llegar hasta aquí!',
    units: {
      days: { one: 'día', other: 'días' },
      hours: { one: 'hora', other: 'horas' },
      minutes: { one: 'minuto', other: 'minutos' },
      seconds: { one: 'segundo', other: 'segundos' },
    } as Record<'days' | 'hours' | 'minutes' | 'seconds', PluralForms>,
  },
};

/* ---------- 2. Хто ми ---------- */

export const about = {
  eyebrow: 'Quiénes somos',
  title: 'Una comunidad donde encontramos a Cristo',
  text: 'Somos los jóvenes de las comunidades neocatecumenales de Úzhgorod. Hemos respondido a la invitación del Papa León XIV de ponernos en camino hacia Seúl. Para nosotros esta peregrinación es un momento muy serio de encuentro con Dios mismo. Queremos recibir luz sobre nuestra vocación y nuestra misión, algo que en este tiempo de tantos miedos e incertidumbre nos resulta decisivo.',
  note: 'Puedes conocer mejor este itinerario cristiano en la [web oficial del Camino Neocatecumenal](https://neocatechumenaleiter.org/).',

  video: {
    title: 'La invitación del papa León\u00a0XIV',
    text: 'Videomensaje del Santo Padre a los jóvenes con motivo de la apertura de las inscripciones para la JMJ de Seúl.',
    play: 'Ver el vídeo',
  },

  organizer: {
    eyebrow: 'Organizador de la colecta',
    name: 'Campomar Hernando Francisco Javier',
    text: 'Coordina la colecta benéfica. Si tienes alguna pregunta, escríbenos: los datos están en la sección «Contacto».',
    link: 'Ir a contactos',
  },

  gallery: {
    title: 'Nuestras fotos',
    hint: 'Haz clic en una foto para ampliarla.',
  },
};

/* ---------- 3. Що таке Всесвітній день молоді ---------- */

export const wyd = {
  eyebrow: 'El viaje',
  title: 'Qué es la Jornada Mundial de la Juventud',
  text: [
    'La Jornada Mundial de la Juventud (JMJ) es una gran peregrinación internacional que el Papa Juan Pablo II puso en marcha en 1985. Es el momento en que la Iglesia reúne a jóvenes de todo el mundo junto al Sucesor de Pedro (el Papa) para fortalecerlos en la fe mediante la escucha de la Palabra, la oración común y la eucaristía. Después de Lisboa (2023), la siguiente parada será Seúl (Corea del Sur), en agosto de 2027.',
  ],
  facts: [
    { label: 'Dónde', value: 'Seúl, Corea del Sur' },
    { label: 'Cuándo', value: '3–8 de agosto de 2027' },
  ],

  why: {
    title: 'Por qué es importante para nosotros',
    items: [
      {
        title: 'Recibir luz para nuestra vida',
        text: 'Vivimos en un tiempo de guerra, incertidumbre y pruebas. En momentos así, es especialmente importante no perder la esperanza.',
      },
      {
        title: 'Descubrir nuestra vocación',
        text: 'Cada uno de nosotros busca respuestas a preguntas importantes: ¿quién soy? ¿Para qué vivo? ¿Qué lugar ha preparado Dios para mí en este mundo?',
      },
      {
        title: 'Hablar de Ucrania',
        text: 'Llevamos con nosotros Transcarpacia y Ucrania, y nuestra oración por la paz. Queremos ser testigos de que Dios no nos abandona y de que, incluso en medio del sufrimiento, la vida tiene sentido y la esperanza no muere.',
      },
      {
        title: 'Regresar para compartir lo recibido',
        text: 'Un camino así transforma. Queremos llevar a casa lo que recibamos allí y compartirlo con nuestras familias, parroquias y nuestra ciudad.',
      },
    ],
  },

  cost: {
    title: 'Cuánto cuesta',
    prefix: 'unos',
    value: '2.000 €',
    label: 'por persona',
    includesTitle: 'Qué incluye esa cantidad',
    includes: ['Vuelo', 'Alojamiento', 'Inscripción', 'Visado', 'Comidas'],
    text: [
      'Para escolares y estudiantes es muchísimo dinero. Muchas familias no pueden costear por sí solas un viaje así.',
      'Por eso reunimos los fondos juntos. Todo lo que logremos recaudar reduce la aportación de cada participante.',
    ],
  },
};

/* ---------- 4. Як допомогти ---------- */

export const help = {
  eyebrow: 'Apoyo',
  title: 'Cómo ayudarnos a llegar a Seúl',
  text: [
    'No hay una cantidad objetivo, y no existe un donativo «demasiado pequeño». Cada grivna es un ladrillo de nuestro camino a Seúl.',
    'La colecta está abierta hasta el 20 de diciembre de 2026. El plazo podrá prorrogarse si fuera necesario, actualizando la información correspondiente. Después del viaje publicaremos en esta web un informe: cuánto hemos recaudado, en qué lo hemos gastado y cómo hemos utilizado el posible remanente.',
    '**Solo aceptamos donativos en efectivo y en persona, en cualquier lugar de Transcarpacia.** Nos alegrará encontrarnos contigo para darte las gracias personalmente.',
  ],
  button: 'Contacta con nosotros',

  steps: {
    title: 'Cómo funciona',
    items: [
      {
        title: 'Ponte en contacto',
        text: 'Llámanos o escríbenos por la aplicación que prefieras. Los contactos están más abajo en esta página.',
      },
      {
        title: 'Quedamos',
        text: 'Nos vemos donde te venga bien, en cualquier lugar de Transcarpacia.',
      },
      {
        title: 'Entrega tu donativo',
        text: 'Nos entregas tu donativo en efectivo, lo anotamos en la matriz de la postal y recibes una Postal del Peregrino.',
      },
    ],
    stub: 'En la matriz de la postal anotamos tu nombre, tu teléfono, el importe y la fecha. La matriz se queda con nosotros: así llevamos el registro de los donativos. Tu teléfono solo lo necesitamos para invitarte a la Velada de agradecimiento; después lo borraremos.',
    notice:
      'En esta web no hay ni habrá números de tarjeta ni de cuenta. Con quienes están en el extranjero lo acordamos todo personalmente. Si dudas de que un mensaje sea realmente nuestro, pregúntanos a través de los contactos de abajo.',
  },

  fundraising: {
    eyebrow: 'No solo pedimos',
    title: 'Cómo recaudamos nosotros mismos',
    lead: 'No esperamos a que otros lo hagan todo por nosotros. Trabajamos para que este viaje sea posible.',
    events: [
      {
        title: 'Concierto benéfico',
        text: 'Cantamos y tocamos para todos los que quieran apoyarnos.',
        note: 'Velada de agradecimiento: 1 de enero de 2027 a las 19:45, Catedral Greco-Católica de la Exaltación de la Santa Cruz de Úzhgorod.',
      },
      {
        title: 'Mercadillos',
        text: 'Vendemos cosas hechas con nuestras propias manos.',
        note: 'Anunciaremos más adelante las fechas y los lugares de los mercadillos.',
      },
    ],
  },

  other: {
    title: 'Otras formas de ayudar',
    items: [
      {
        title: 'Ven a un concierto o a un mercadillo',
        text: 'Escúchanos cantar o compra algo hecho por nuestras manos.',
      },
      {
        title: 'Comparte la web',
        text: 'Envía el enlace a tus amigos y a tu familia. Cuanta más gente nos conozca, mejor.',
      },
      {
        title: 'Ayúdanos con la organización',
        text: '¿Tienes una sala, equipo de sonido o una buena idea para un acto? Escríbenos.',
      },
    ],
  },
};

/* ---------- 5. Наша подяка ---------- */

export const thanks = {
  eyebrow: 'Nuestro agradecimiento',
  title: 'Nos ponemos en camino juntos: la Postal del Peregrino',
  intro: 'No queremos solo pedir ayuda: queremos compartir contigo nuestra alegría.',
  text: 'A todo el que apoye nuestro camino con un donativo a partir de 200 UAH (unos 4 €) le regalamos una **Postal del Peregrino**. Es la señal de que peregrinas espiritualmente con nosotros.',
  rule: 'Cada 200 UAH de donativo, una postal',
  evening:
    'En cuanto terminemos nuestra colecta, invitaremos a todos los que nos han apoyado a la **Velada de agradecimiento**: nuestro concierto benéfico, que tendrá lugar el 1 de enero de 2027 a las 19:45 en la Catedral Greco-Católica de la Exaltación de la Santa Cruz de Úzhgorod. Publicaremos los resultados de la colecta en esta web.',
  mockup: {
    thanks: '¡Gracias!',
    note: '¡Aquí irá el diseño de la postal!',
    alt: 'Postal del Peregrino',
    open: 'Ampliar',
  },
};

/* ---------- 5а. Подарунки від благодійників ---------- */

export const gifts = {
  eyebrow: 'Regalos',
  title: 'Regalos de nuestros colaboradores y benefactores',
  intro: 'Gracias al apoyo de nuestros patrocinadores y benefactores, hemos recibido regalos muy especiales:',
  items: {
    vacuum: 'Robot aspirador',
    projector: 'Proyector',
    more: 'Y otras agradables sorpresas',
  },
  text:
    'Cada uno de estos regalos representa la generosidad de personas y empresas que han confiado en nuestra iniciativa y nos ayudan a acercarnos a nuestra meta: el viaje de los jóvenes a Seúl. Estos regalos se sortearon de forma presencial el 20 de diciembre de 2026, en un encuentro de los jóvenes que han participado en el reparto de las postales, entre ellos.',
  evening:
    'Además, como agradecimiento a todos nuestros benefactores, en lugar de la velada de agradecimiento en línea, preparamos un concierto de Navidad con villancicos en varios idiomas. Queremos compartir la alegría de la Navidad y dar las gracias a todos por su ayuda. El concierto tendrá lugar el 1 de enero de 2027 a las 19:45 en la Catedral Greco-Católica de la Exaltación de la Santa Cruz de Úzhgorod.',
  thanks: 'Queremos expresar nuestro más sincero agradecimiento a todos nuestros patrocinadores y benefactores por su generosidad, su confianza y su deseo de formar parte de esta iniciativa, ¡independientemente de la cantidad aportada!',
  motto: '¡Juntos podemos lograr mucho más!',
  alt: 'Una caja de regalo dorada abierta con un robot aspirador, un proyector, una cámara y un vale para una cena',
  certificates: {
    toggle: 'Muchos vales distintos',
    hint: 'Toca para verlos',
    note: 'Toca un vale para verlo en grande.',
    label: 'Vale',
    items: {
      dinner: 'Cena para dos en el restaurante Old Continent',
      photo: 'Sesión de fotos profesional',
      english: 'Curso intensivo de inglés, 10 clases',
      cake: 'Tarta de hasta 3 kg',
      honey: 'Tarro de miel ecológica de Transcarpatia',
      water: '100 litros de agua potable',
    },
  },
  results: {
    title: 'Resultados del sorteo de regalos',
    intro:
      'Los regalos de nuestros benefactores se sortearon el 20\u00a0de diciembre de 2026, en el encuentro de jóvenes, entre los participantes que repartieron las postales del peregrino. ¡Enhorabuena a los ganadores!',
    columns: { number: 'Benefactor N.º', gift: 'Regalo' },
    items: {
      '0054': 'Certificado para una tarta de hasta 3\u00a0kg',
      '0058': 'Certificado para equipos Kärcher por valor de 5000\u00a0UAH',
      '0130': 'Cuchillos Zunmark',
      '0226': 'Mochila Eastpak',
      '0235': 'Proyector TOPTRO TR80',
      '0252': 'Certificado para una sesión de fotos profesional',
      '0421': 'Robot aspirador Braava jet m6',
      '0466': 'Impresora HP LaserJet Pro M15w',
      '0487': 'Certificado para un curso intensivo de inglés',
      '0528': 'Certificado para un tarro de miel ecológica de Transcarpatia',
      '0794': 'Certificado para una cena para dos en el restaurante Old Continent',
      '0800': 'Certificado para 100\u00a0l de agua potable',
    },
    concert: {
      eyebrow: 'Invitación',
      title: 'Concierto de Navidad',
      subtitle: 'Villancicos en varios idiomas',
      text: 'Estamos encantados de invitaros a un concierto para agradeceros vuestra ayuda',
      date: '1\u00a0de enero de 2027 · 19:45',
      place: 'Catedral greco-católica de la Exaltación de la Santa Cruz de Úzhhorod',
    },
    thanks: '¡Muchas gracias a todos nuestros patrocinadores y benefactores por su generosidad y confianza! ¡Juntos podemos más!',
  },
};

/* ---------- 6. Контакти ---------- */

export const contacts = {
  eyebrow: 'Contacto',
  title: 'Contactos',
  lead: 'Escríbenos o llámanos y quedamos para vernos.',
  callLabel: 'Llamar',

  abroad: {
    title: '¿Estás en el extranjero?',
    text: 'Escríbenos y lo organizamos de forma individual.',
    button: 'Escríbenos',
  },
};

/* ---------- 7. Підвал ---------- */

export const footer = {
  legalLang: 'es',
  about: 'Jóvenes de las comunidades neocatecumenales de Úzhgorod.',
  disclaimer: 'Esta es la web de nuestro grupo de jóvenes, no un recurso oficial de la Jornada Mundial de la Juventud.',
  navTitle: 'Secciones de la página',
  privacy: 'Sin cookies ni rastreadores: solo contamos clics, de forma anónima.',
  sourceLabel: 'Código abierto en GitHub',
  rights: '© 2026 · Código publicado bajo licencia MIT.',
  sourceHref: 'https://github.com/quinnyaa/wyd-seoul-zakarpattya',
};

/* ---------- Фото ---------- */

export const photos = {
  alt: {
    hero: 'Foto de grupo de nuestros jóvenes: unas treinta personas de pie y sentadas juntas en una sala luminosa',
    community:
      'Encuentro de jóvenes en una sala con vigas de madera: unas treinta personas sentadas en semicírculo escuchan a dos presentadores junto a una pantalla con un mapa',
    gallery1: 'Una chica en la cocina coloca con pinzas cáscara de naranja confitada para un mercadillo benéfico',
    gallery2: 'Jóvenes de excursión por los Cárpatos',
    gallery3: 'Jóvenes junto a la mesa de un mercadillo benéfico con bollería en bolsitas y una pancarta que dice «Seúl 2027 para el encuentro de jóvenes»',
    gallery4: 'Jóvenes cantando en un concierto benéfico',
  },
  placeholder: 'Espacio para una foto',
  open: 'Ampliar foto',
  viewer: 'Visor de fotos',
  close: 'Cerrar',
  prev: 'Foto anterior',
  next: 'Foto siguiente',
};

/* ---------- 404 ---------- */

export const notFound = {
  title: 'Página no encontrada',
  heading: 'Aquí no hay nada',
  text: 'Parece que esta página se ha perdido en algún punto entre los Cárpatos y Seúl.',
  button: 'Ir al inicio',
};

/* ---------- Сторінка інтенцій (/intention/) ---------- */

export const intention = {
  title: 'Tus intenciones',
  eyebrow: 'Intenciones',
  heading: 'Déjanos tus intenciones',
  lead: 'Escríbenos por quién o por qué quieres que recemos: llevaremos tus intenciones con nosotros a Seúl.',
  back: 'Volver',
  invite: {
    title: '¿Ya nos has ayudado?',
    text: 'Queremos rezar por ti. Déjanos tus intenciones y las llevaremos con nosotros a Seúl.',
    button: 'Dejar intenciones',
  },
  fields: {
    firstName: 'Nombre',
    lastName: 'Apellidos',
    phone: 'Teléfono',
    phoneHint: 'Con el prefijo del país, por ejemplo +34…',
    intention: 'Intenciones',
    intentionHint: 'Por quién o por qué quieres que recemos.',
  },
  consent: 'Acepto el tratamiento de mis datos.',
  privacyToggle: '¿Qué datos y para qué?',
  privacy:
    'Guardamos solo lo que escribes aquí: nombre, apellidos, teléfono e intenciones. El nombre y las intenciones los necesitamos para saber por quién y por qué rezar, y el teléfono para invitarte a la Velada de agradecimiento. Estos datos solo los ven los organizadores de la colecta y no se los pasamos a nadie más. Después de la peregrinación se borrarán todos los datos; si quieres que sea antes, escríbenos a través de los [contactos](/#contacts).',
  submit: 'Enviar',
  sending: 'Enviando…',
  success: {
    title: '¡Gracias!',
    text: 'Hemos recibido tus intenciones y las llevaremos a Seúl.',
    button: 'Ir al inicio',
  },
  errors: {
    required: 'Rellena el campo «{field}» para enviar el formulario.',
    consent: 'Marca la casilla de consentimiento: sin ella no podemos aceptar el formulario.',
    failed: 'No se ha podido enviar. Inténtalo de nuevo un poco más tarde o escríbenos.',
  },
};

/* ---------- Правити не потрібно ---------- */

export const texts = { site, nav, hero, about, wyd, help, thanks, gifts, contacts, footer, photos, notFound, intention };

export default texts satisfies Texts;
